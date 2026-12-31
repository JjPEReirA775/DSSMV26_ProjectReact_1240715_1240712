import { API_URL, API_KEY } from '../config/api';

export async function request(path, options = {}) {
  const res = await fetch(API_URL + path, {
    ...options,
    headers: {
      'x-apikey': API_KEY,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...options.headers,
    },
  });

  if (!res.ok) {
    const detail = await res.text();          // o restdb explica o motivo no corpo
    throw new Error(`restdb ${res.status}: ${detail}`);
  }
  return res.status === 204 ? null : res.json();
}