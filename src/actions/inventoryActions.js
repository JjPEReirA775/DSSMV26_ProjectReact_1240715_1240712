import { INVENTORY_STARTED, INVENTORY_SUCCESS, INVENTORY_FAILURE } from './actionTypes';
import { getInventory } from '../api/inventoryApi';

export const inventoryStarted = () => ({ type: INVENTORY_STARTED });
export const inventorySuccess = (parts) => ({ type: INVENTORY_SUCCESS, payload: { parts } });
export const inventoryFailure = (error) => ({ type: INVENTORY_FAILURE, payload: { error } });

export const fetchInventory = async (dispatch) => {
    dispatch(inventoryStarted());
    try {
        dispatch(inventorySuccess(await getInventory()));
    } catch (e) {
        dispatch(inventoryFailure(e.message));
    }
};