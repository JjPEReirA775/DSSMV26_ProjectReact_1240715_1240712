import { INVENTORY_STARTED, INVENTORY_SUCCESS, INVENTORY_FAILURE, INVENTORY_PART_REMOVED } from './actionTypes';
import { getInventory, deleteFromInventory } from '../service/inventoryApi';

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

export const inventoryPartRemoved = (id) => ({ type: INVENTORY_PART_REMOVED, payload: { id } });

// vende uma peça de cada vez: cada uma só sai da lista depois de apagada no restdb
export const sellParts = async (ids, dispatch) => {
    dispatch(inventoryStarted());
    try {
        for (const id of ids) {
            await deleteFromInventory(id);
            dispatch(inventoryPartRemoved(id));
        }
    } catch (e) {
        dispatch(inventoryFailure(e.message));
        return;
    }
    await fetchInventory(dispatch);
};