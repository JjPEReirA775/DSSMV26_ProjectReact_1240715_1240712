import { request } from './restdbApi';

export const getParts = () =>
    request('parts', { headers: { 'cache-control': 'no-cache' } });