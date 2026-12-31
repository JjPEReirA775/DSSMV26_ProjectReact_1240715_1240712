import { request } from './restdbApi';

export const getInventory = () =>
    request('inventory', { headers: { 'cache-control': 'no-cache' } });

// o restdb aceita um array e cria um registo por peça
export const addToInventory = (parts) =>
    request('inventory', { method: 'POST', body: JSON.stringify(parts) });

export const deleteFromInventory = (id) => request(`inventory/${id}`, { method: 'DELETE' });