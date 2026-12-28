/**
 * API utilities
 */

import { mockApi } from './mockApi';

const API_BASE = import.meta.env.DEV ? 'http://localhost:3000' : '';
const USE_MOCK = import.meta.env.DEV; // Use mock API in development

export async function login(nickname, date) {
  // Use mock API in dev mode
  if (USE_MOCK) {
    return mockApi.login(nickname, date);
  }

  const res = await fetch(`${API_BASE}/api/unlock`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ nickname, date }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || data.error || 'Login failed');
  }

  return data;
}

let cachedContent = null;

export async function getContent() {
  if (cachedContent) return cachedContent;

  // Use mock API in dev mode
  if (USE_MOCK) {
    cachedContent = await mockApi.getContent();
    return cachedContent;
  }

  const res = await fetch(`${API_BASE}/api/content`, {
    credentials: 'include',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch content');
  }

  cachedContent = await res.json();
  return cachedContent;
}

export function getPhotoUrl(id) {
  // Use mock API in dev mode
  if (USE_MOCK) {
    return mockApi.getPhotoUrl(id);
  }

  return `${API_BASE}/api/photo?id=${id}`;
}
