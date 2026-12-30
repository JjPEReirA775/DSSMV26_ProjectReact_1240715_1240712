export const validateVin = (vin) => {
    if (!vin) return "The VIN field can't be empty.";
    if (vin.length !== 17) return 'Wrong VIN format - not enough characters.';
    return null;
};

export const validateSalvage = (salvageable, selectedCount) => {
    if (salvageable === null) return 'Please answer if the vehicle is salvageable.';
    if (salvageable && selectedCount === 0) return 'Please select at least one part.';
    return null;
};

export const validateYear = (year) =>
    year > 0 && year < 1980
        ? "Vehicle rejected: The system doesn't accept models prior to 1980."
        : null;

        