export async function decodeVin(vin) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    try {
        console.log('A pedir à NHTSA...');
        const res = await fetch(
            `https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${vin}?format=json`,
            { signal: controller.signal }
        );
        console.log('NHTSA respondeu', res.status);
        if (!res.ok) throw new Error(`NHTSA ${res.status}`);

        const r = (await res.json()).Results?.[0];
        if (!r || !r.Make || r.Make === 'Unknown') return null;   // VIN inválido

        return { vin, make: r.Make, model: r.Model, year: parseInt(r.ModelYear, 10) || 0 };
    } finally {
        clearTimeout(timer);
    }
}