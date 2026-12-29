export async function decodeVin(vin) {
    const res = await fetch(
        `https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${vin}?format=json`
    );
    if (!res.ok) throw new Error(`NHTSA ${res.status}`);

    const r = (await res.json()).Results?.[0];
    if (!r || !r.Make || r.Make === 'Unknown') return null;   // VIN inválido

    return { vin, make: r.Make, model: r.Model, year: parseInt(r.ModelYear, 10) || 0 };
}