import { RESTDB_URL, RESTDB_API_KEY } from '../config';

export async function getParts() {
    console.log('A pedir as parts...');

    const res = await fetch(`${RESTDB_URL}/parts`, {
        headers: { 'x-apikey': RESTDB_API_KEY, 'cache-control': 'no-cache' },
    });
    console.log('restdb respondeu', res.status);
    if (!res.ok) throw new Error(`restdb ${res.status}`);

    return res.json();   // array de peças
}