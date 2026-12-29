import {
    INTAKE_STARTED, INTAKE_LOOKUP_SUCCESS, INTAKE_FAILURE, INTAKE_RESET, INTAKE_SAVE_STARTED, INTAKE_SAVE_SUCCESS, INTAKE_SAVE_FAILURE,
} from '../actions/actionTypes';
import { initialState } from './initialState';

export default function reducer(state, action) {
    switch (action.type) {
        case INTAKE_STARTED:
            return { ...state, intake: { loading: true, error: null, vehicle: null } };
        case INTAKE_LOOKUP_SUCCESS:
            return { ...state, intake: { loading: false, error: null, vehicle: action.payload.vehicle } };
        case INTAKE_FAILURE:
            return { ...state, intake: { loading: false, error: action.payload.error, vehicle: null } };
        case INTAKE_RESET:
            return { ...state, intake: initialState.intake };
        case INTAKE_SAVE_STARTED:
            return { ...state, intake: { ...state.intake, loading: true } };
        case INTAKE_SAVE_SUCCESS:
            return { ...state, intake: { ...state.intake, loading: false, saved: true } };
        case INTAKE_SAVE_FAILURE:
            return { ...state, intake: { ...state.intake, loading: false, error: action.payload.error } };
        default:
            return state;
    }
}