import { request } from './restdbApi';

const fromRestdb = (d) => ({
    _id: d._id,
    vin: d.VIN,
    make: d.Make,
    model: d.Model,
    year: d.Year,
});

export async function getHistory() {
    const docs = await request('history', { headers: { 'cache-control': 'no-cache' } });
    return docs.map(fromRestdb);
}

export const addToHistory = (v) =>
    request('history', {
        method: 'POST',
        body: JSON.stringify({ VIN: v.vin, Make: v.make, Model: v.model, Year: v.year }),
    });