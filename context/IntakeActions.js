import {
    INTAKE_STARTED, INTAKE_LOOKUP_SUCCESS, INTAKE_FAILURE, INTAKE_RESET, INTAKE_SAVE_STARTED, INTAKE_SAVE_SUCCESS, INTAKE_SAVE_FAILURE,
    PARTS_STARTED, PARTS_SUCCESS, PARTS_FAILURE, PART_TOGGLED,
    SALVAGE_ANSWERED,
} from './actionTypes';
import { validateVin, validateYear, validateSalvage } from './validators';
import { decodeVin } from '../service/nhtsaApi';
import { postIntake } from '../service/intakeApi'
import { getParts } from '../service/partsApi';

export const intakeStarted = () => ({ type: INTAKE_STARTED });
export const intakeLookupSuccess = (vehicle) => ({ type: INTAKE_LOOKUP_SUCCESS, payload: { vehicle } });
export const intakeFailure = (error) => ({ type: INTAKE_FAILURE, payload: { error } });
export const intakeReset = () => ({ type: INTAKE_RESET });
export const intakeSaveStarted = () => ({ type: INTAKE_SAVE_STARTED });
export const intakeSaveSuccess = () => ({ type: INTAKE_SAVE_SUCCESS });
export const intakeSaveFailure = (error) => ({ type: INTAKE_SAVE_FAILURE, payload: { error } });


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

export const registerVehicle = async (vehicle, dispatch) => {
    dispatch(intakeSaveStarted());
    try {
        await postIntake(vehicle);
        dispatch(intakeSaveSuccess());
    } catch (e) {
        const message = e.message.includes('Already exists')
            ? 'This vehicle is already registered.'
            : e.message;
        dispatch(intakeSaveFailure(message));
    }
};

export const submitIntake = async (intake, parts, dispatch) => {
    const { vehicle, salvageable } = intake;

    const chosen = salvageable
        ? (parts.items ?? [])
            .filter((p) => parts.selected.includes(p._id))
            .map((p) => ({
                name: p.name,
                associatedVIN: vehicle.vin,
                associatedModel: vehicle.model,
                associatedMake: vehicle.make,
                associatedYear: vehicle.year,
            }))
        : [];

    const error = validateSalvage(salvageable, chosen.length);
    if (error) return dispatch(intakeSaveFailure(error));

    return registerVehicle({ ...vehicle, isSalvageable: salvageable, parts: chosen }, dispatch);
};