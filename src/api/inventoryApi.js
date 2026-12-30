import { request } from './restdbApi';

export const getInventory = () =>
    request('inventory', { headers: { 'cache-control': 'no-cache' } });