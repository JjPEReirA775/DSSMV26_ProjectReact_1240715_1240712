import {
    INTAKE_STARTED, INTAKE_LOOKUP_SUCCESS, INTAKE_FAILURE, INTAKE_RESET,
} from './actionTypes';
import { validateVin, validateYear } from './validators';
import { decodeVin } from '../api/nhtsaApi';

export const intakeStarted = () => ({ type: INTAKE_STARTED });
export const intakeLookupSuccess = (vehicle) => ({ type: INTAKE_LOOKUP_SUCCESS, payload: { vehicle } });
export const intakeFailure = (error) => ({ type: INTAKE_FAILURE, payload: { error } });
export const intakeReset = () => ({ type: INTAKE_RESET });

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