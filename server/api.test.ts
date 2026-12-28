import express from 'express';
import request from 'supertest';
import { describe, expect, test, vi } from 'vitest';
import { createApi } from './api';

// Builds the API with a fake database, so the tests don't need Postgres running.
function createTestServer(fakeQuery: ReturnType<typeof vi.fn>) {
  const testServer = express();
  testServer.use('/api', createApi({ query: fakeQuery } as never));
  return testServer;
}

describe('GET /api/hello', () => {
  test('returns the message from the database', async () => {
    const fakeQuery = vi.fn().mockResolvedValue({ rows: [{ message: 'Hello World!' }] });

    const response = await request(createTestServer(fakeQuery)).get('/api/hello');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Hello World!' });
    expect(fakeQuery).toHaveBeenCalledOnce();
  });

  test('returns 500 when the database fails', async () => {
    const fakeQuery = vi.fn().mockRejectedValue(new Error('connection refused'));
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const response = await request(createTestServer(fakeQuery)).get('/api/hello');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Could not reach the database' });
  });
});

describe('GET /api/colleagues', () => {
  test('returns the colleagues from the database', async () => {
    const colleagues = [{ uid: 1, firstname: 'Jake', lastname: 'Lambert' }];
    const fakeQuery = vi.fn().mockResolvedValue({ rows: colleagues });

    const response = await request(createTestServer(fakeQuery)).get('/api/colleagues');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ colleagues });
  });

  test('returns 500 when the database fails', async () => {
    const fakeQuery = vi.fn().mockRejectedValue(new Error('connection refused'));
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const response = await request(createTestServer(fakeQuery)).get('/api/colleagues');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Could not load colleagues' });
  });
});
