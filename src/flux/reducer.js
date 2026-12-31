import {
    INTAKE_STARTED, INTAKE_LOOKUP_SUCCESS, INTAKE_FAILURE, INTAKE_RESET, INTAKE_SAVE_STARTED, INTAKE_SAVE_SUCCESS, INTAKE_SAVE_FAILURE,
    PARTS_STARTED, PARTS_SUCCESS, PARTS_FAILURE, PART_TOGGLED,
    SALVAGE_ANSWERED, REGISTRY_STARTED, REGISTRY_SUCCESS, REGISTRY_FAILURE,
    INVENTORY_STARTED, INVENTORY_SUCCESS, INVENTORY_FAILURE, INVENTORY_PART_REMOVED,
    HISTORY_STARTED, HISTORY_SUCCESS, HISTORY_FAILURE,
    DISPOSAL_STARTED, DISPOSAL_FAILURE, DISPOSAL_RESET, PARTS_MOVED, VEHICLE_DISCARDED,
} from '../actions/actionTypes';
import { initialState } from './initialState';

export default function reducer(state, action) {
    switch (action.type) {
        case INTAKE_STARTED:
            return { ...state, intake: { ...initialState.intake, loading: true }, parts: initialState.parts };
        case INTAKE_LOOKUP_SUCCESS:
            return { ...state, intake: { ...initialState.intake, vehicle: action.payload.vehicle } };
        case INTAKE_FAILURE:
            return { ...state, intake: { ...initialState.intake, error: action.payload.error }, parts: initialState.parts };
        case INTAKE_RESET:
            return { ...state, intake: initialState.intake, parts: initialState.parts };
        case INTAKE_SAVE_STARTED:
            return { ...state, intake: { ...state.intake, loading: true } };
        case INTAKE_SAVE_SUCCESS:
            return { ...state, intake: { ...initialState.intake, saved: true }, parts: initialState.parts };
        case INTAKE_SAVE_FAILURE:
            return { ...state, intake: { ...state.intake, loading: false, error: action.payload.error } };
        case SALVAGE_ANSWERED:
            return {
                ...state,
                intake: { ...state.intake, salvageable: action.payload.salvageable },
                parts: initialState.parts,
            };
        case PARTS_STARTED:
            return { ...state, parts: { loading: true, error: null, items: null, selected: [] } };
        case PARTS_SUCCESS:
            return { ...state, parts: { loading: false, error: null, items: action.payload.parts, selected: [] } };
        case PARTS_FAILURE:
            return { ...state, parts: { loading: false, error: action.payload.error, items: null, selected: [] } };
        case PART_TOGGLED: {
            const { id } = action.payload;
            const selected = state.parts.selected.includes(id)
                ? state.parts.selected.filter((x) => x !== id)   // já estava: tira
                : [...state.parts.selected, id];                 // não estava: junta
            return { ...state, parts: { ...state.parts, selected } };
        }
        case REGISTRY_STARTED:
            return { ...state, registry: { ...state.registry, loading: true, error: null } };
        case REGISTRY_SUCCESS:
            return { ...state, registry: { loading: false, error: null, data: action.payload.vehicles } };
        case REGISTRY_FAILURE:
            return { ...state, registry: { ...state.registry, loading: false, error: action.payload.error } };
        case INVENTORY_STARTED:
            return { ...state, inventory: { ...state.inventory, loading: true, error: null } };
        case INVENTORY_SUCCESS:
            return { ...state, inventory: { loading: false, error: null, data: action.payload.parts } };
        case INVENTORY_FAILURE:
            return { ...state, inventory: { ...state.inventory, loading: false, error: action.payload.error } };
        case INVENTORY_PART_REMOVED: {
            const data = state.inventory.data.filter((p) => p._id !== action.payload.id);
            return { ...state, inventory: { ...state.inventory, data } };
        }
        case HISTORY_STARTED:
            return { ...state, history: { ...state.history, loading: true, error: null } };
        case HISTORY_SUCCESS:
            return { ...state, history: { loading: false, error: null, data: action.payload.vehicles } };
        case HISTORY_FAILURE:
            return { ...state, history: { ...state.history, loading: false, error: action.payload.error } };
        case DISPOSAL_STARTED:
            return { ...state, disposal: { loading: true, error: null } };
        case DISPOSAL_FAILURE:
            return { ...state, disposal: { loading: false, error: action.payload.error } };
        case DISPOSAL_RESET:
            return { ...state, disposal: initialState.disposal };
        case PARTS_MOVED: {
            const { id, parts } = action.payload;
            const data = state.registry.data.map((v) => (v._id === id ? { ...v, parts } : v));
            return { ...state, registry: { ...state.registry, data } };
        }
        case VEHICLE_DISCARDED: {
            const data = state.registry.data.filter((v) => v._id !== action.payload.id);
            return { ...state, registry: { ...state.registry, data }, disposal: initialState.disposal };
        }
        default:
            return state;
    }
}