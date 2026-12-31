import { HISTORY_STARTED, HISTORY_SUCCESS, HISTORY_FAILURE } from './actionTypes';
import { getHistory } from '../service/historyApi';

export const historyStarted = () => ({ type: HISTORY_STARTED });
export const historySuccess = (vehicles) => ({ type: HISTORY_SUCCESS, payload: { vehicles } });
export const historyFailure = (error) => ({ type: HISTORY_FAILURE, payload: { error } });

export const fetchHistory = async (dispatch) => {
    dispatch(historyStarted());
    try {
        dispatch(historySuccess(await getHistory()));
    } catch (e) {
        dispatch(historyFailure(e.message));
    }
};