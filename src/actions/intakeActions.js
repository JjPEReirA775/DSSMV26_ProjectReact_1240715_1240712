import {
    INTAKE_STARTED, INTAKE_LOOKUP_SUCCESS, INTAKE_FAILURE, INTAKE_RESET,
    PARTS_STARTED, PARTS_SUCCESS, PARTS_FAILURE, PART_TOGGLED,
    SALVAGE_ANSWERED,
} from './actionTypes';
import { validateVin, validateYear } from './validators';
import { decodeVin } from '../api/nhtsaApi';
import { getParts } from '../api/partsApi';

export const intakeStarted = () => ({ type: INTAKE_STARTED });
export const intakeLookupSuccess = (vehicle) => ({ type: INTAKE_LOOKUP_SUCCESS, payload: { vehicle } });
export const intakeFailure = (error) => ({ type: INTAKE_FAILURE, payload: { error } });
export const intakeReset = () => ({ type: INTAKE_RESET });

export const partsStarted = () => ({ type: PARTS_STARTED });
export const partsSuccess = (parts) => ({ type: PARTS_SUCCESS, payload: { parts } });
export const partsFailure = (error) => ({ type: PARTS_FAILURE, payload: { error } });

export const partToggled = (id) => ({ type: PART_TOGGLED, payload: { id } });

export const lookupParts = async (vehicle, dispatch) => {
    dispatch(partsStarted());
    try {
        dispatch(partsSuccess(await getParts(vehicle)));
    } catch (e) {
        dispatch(partsFailure(e.message));
    }
};

export const salvageAnswered = (salvageable) => ({ type: SALVAGE_ANSWERED, payload: { salvageable } });

export const answerSalvageable = async (salvageable, vehicle, dispatch) => {
    dispatch(salvageAnswered(salvageable));
    if (salvageable) await lookupParts(vehicle, dispatch);   // só pede as peças se for "Yes"
};

export const lookupVehicle = async (rawVin, dispatch) => {
    const vin = rawVin.trim().toUpperCase();

    const vinError = validateVin(vin);
    if (vinError) return dispatch(intakeFailure(vinError));

    dispatch(intakeStarted());
    try {
        const vehicle = await decodeVin(vin);
        if (!vehicle) return dispatch(intakeFailure("Couldn't get vehicle data. Invalid VIN."));

        const yearError = validateYear(vehicle.year);
        if (yearError) return dispatch(intakeFailure(yearError));

        dispatch(intakeLookupSuccess(vehicle));
    } catch (e) {
        dispatch(intakeFailure(e.message));
    }
};