const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
// Mock db connection to prevent server.js from connecting automatically
jest.mock('../config/db', () => jest.fn());
const User = require('../models/User');

let mongoServer;
let app; // app will be required after setting env

const TEST_USER = {
  name: 'Test User',
  email: 'test@example.com',
  password: 'TestPassword123'
};

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  
  process.env.MONGO_URI = uri;
  process.env.JWT_SECRET = 'testsecret';
  
  // We need to ensure we don't have open connections from requires
  if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
  }
  
  // Require app now, which triggers connectDB using our new URI
  // Depending on how connectDB is implemented, it might try to connect immediately
  // Start fresh by clearing cache if needed, but usually just require is enough if not cached
  jest.isolateModules(() => {
      app = require('../server');
  });
  
  // Wait for connection
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('POST /api/auth/register', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(TEST_USER);
    
    expect(res.statusCode).toBe(201);
    expect(res.body.email).toBe(TEST_USER.email);
    expect(res.body.token).toBeDefined();
  });

  it('should not register duplicate user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(TEST_USER);
    
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('User already exists');
  });
});

describe('POST /api/auth/login', () => {
  it('should login an existing user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: TEST_USER.email,
        password: TEST_USER.password,
      });
    
    expect(res.statusCode).toBe(200);
    expect(res.body.email).toBe(TEST_USER.email);
    expect(res.body.token).toBeDefined();
  });

  it('should reject invalid password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: TEST_USER.email,
        password: 'WrongPassword',
      });
    
    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe('Invalid email or password');
  });
});
