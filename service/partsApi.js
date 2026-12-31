import { request } from './Service';

export const getParts = () =>
    request('parts', { headers: { 'cache-control': 'no-cache' } });