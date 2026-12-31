import { request } from './restdbApi';

const toRestdb = (v) => {
    const doc = {
        VIN: v.vin,
        Make: v.make,
        Model: v.model,
        Year: v.year,
        is_salvageable: v.isSalvageable,
    };
    if (v.parts && v.parts.length > 0) doc.parts = v.parts;   // o Java só enviava parts se não estivessem vazias
    return doc;
};

export const fromRestdb = (d) => ({
    _id: d._id,
    vin: d.VIN,
    make: d.Make,
    model: d.Model,
    year: d.Year,
    isSalvageable: d.is_salvageable,
    parts: d.parts ?? [],
});

export async function postIntake(vehicle) {
    const saved = await request('intakes', {
        method: 'POST',
        body: JSON.stringify(toRestdb(vehicle)),
    });
    return fromRestdb(saved);
}

export async function getIntakes() {
    const docs = await request('intakes', { headers: { 'cache-control': 'no-cache' } });
    return docs.map(fromRestdb);
}

// guarda no intake só as peças que ainda estão no veículo
export const updateIntakeParts = (id, parts) =>
    request(`intakes/${id}`, { method: 'PATCH', body: JSON.stringify({ parts }) });

export const deleteIntake = (id) => request(`intakes/${id}`, { method: 'DELETE' });