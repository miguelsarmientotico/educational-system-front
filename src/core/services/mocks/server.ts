// src/mocks/server.ts
import { setupServer } from 'msw/node';
import { userHandlers } from './users';

export const server = setupServer(...userHandlers);
