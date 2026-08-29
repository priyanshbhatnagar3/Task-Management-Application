import { beforeAll, afterAll } from 'vitest';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_key_12345678901234567890';
process.env.PORT = '5001';

beforeAll(() => {
  // Test setup initialization
});

afterAll(() => {
  // Cleanup
});
