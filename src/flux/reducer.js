import {
    INTAKE_STARTED, INTAKE_LOOKUP_SUCCESS, INTAKE_FAILURE, INTAKE_RESET,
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
        default:
            return state;
    }
}