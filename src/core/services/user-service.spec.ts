// stores/counter.spec.ts
import { describe, it, expect, beforeEach, afterEach, afterAll, beforeAll, vi } from 'vitest'

import { setActivePinia, createPinia } from 'pinia'
import { useUserService } from './user-service'
import {server} from './mocks/server'
import { http, HttpResponse } from 'msw'

describe('User Service', () => {
  beforeAll(() => {
    server.listen();
  })
  afterEach(() => {
    server.resetHandlers();
  })
  afterAll(() => {
    server.close();
  })
  beforeEach(() => {
    setActivePinia(createPinia());
  })
  it('getUser', async () => {
    server.use(
      http.get('http://localhost:8000/user/2', async() => {
        return HttpResponse.json({ id: 2, name: 'Default User' });
      })
    );
    const userService = useUserService();
    const user = await userService.getUser(2);
    expect(user).toEqual({
      id: 2,
      name: 'Default User',
    });
  })
  it('should handle 404 error', async () => {
  server.use(
    http.get('http://localhost:8000/user/999', async () => {
      return HttpResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    })
  );

  const userService = useUserService();

  await expect(userService.getUser(999)).rejects.toMatchObject({
    status: 404,
    message: 'User not found'
  });
});
})
