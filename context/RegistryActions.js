import { REGISTRY_STARTED, REGISTRY_SUCCESS, REGISTRY_FAILURE } from './actionTypes';
import { getIntakes } from '../service/intakeApi';

export const registryStarted = () => ({ type: REGISTRY_STARTED });
export const registrySuccess = (vehicles) => ({ type: REGISTRY_SUCCESS, payload: { vehicles } });
export const registryFailure = (error) => ({ type: REGISTRY_FAILURE, payload: { error } });

export const fetchRegistry = async (dispatch) => {
    dispatch(registryStarted());
    try {
        dispatch(registrySuccess(await getIntakes()));
    } catch (e) {
        dispatch(registryFailure(e.message));
    }
};