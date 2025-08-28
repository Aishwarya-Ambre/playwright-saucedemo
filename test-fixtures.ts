import { test as base } from '@playwright/test';

// Example of adding custom fixtures later (API clients, test users, etc.)
// For now, we just re-export base. Use like: import { test, expect } from '../fixtures/test-fixtures';

export const test = base;
export const expect = test.expect;
