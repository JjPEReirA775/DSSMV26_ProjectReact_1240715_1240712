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