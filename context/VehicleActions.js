import {
    DISPOSAL_STARTED, DISPOSAL_FAILURE, DISPOSAL_RESET, PARTS_MOVED, VEHICLE_DISCARDED,
} from './actionTypes';
import { updateIntakeParts, deleteIntake } from '../service/intakeApi';
import { addToInventory } from '../service/inventoryApi';
import { addToHistory } from '../service/historyApi';

export const disposalStarted = () => ({ type: DISPOSAL_STARTED });
export const disposalFailure = (error) => ({ type: DISPOSAL_FAILURE, payload: { error } });
export const disposalReset = () => ({ type: DISPOSAL_RESET });
export const partsMoved = (id, parts) => ({ type: PARTS_MOVED, payload: { id, parts } });
export const vehicleDiscarded = (id) => ({ type: VEHICLE_DISCARDED, payload: { id } });

const toInventory = (vehicle, part) => ({
    name: part.name,
    associatedVIN: vehicle.vin,
    associatedModel: vehicle.model,
    associatedMake: vehicle.make,
    associatedYear: vehicle.year,
});

// cria as peças no inventory e depois tira-as do intake
const transfer = async (vehicle, moving, remaining, dispatch) => {
    await addToInventory(moving.map((part) => toInventory(vehicle, part)));
    try {
        await updateIntakeParts(vehicle._id, remaining);
    } catch (e) {
        throw new Error(
            `The parts are already in Inventory but the vehicle was not updated. Check restdb before retrying. (${e.message})`
        );
    }
    dispatch(partsMoved(vehicle._id, remaining));
};

export const movePartsToInventory = async (vehicle, indexes, dispatch) => {
    const moving = vehicle.parts.filter((_, i) => indexes.includes(i));
    const remaining = vehicle.parts.filter((_, i) => !indexes.includes(i));
    if (moving.length === 0) return false;

    dispatch(disposalStarted());
    try {
        await transfer(vehicle, moving, remaining, dispatch);
        dispatch(disposalReset());
        return true;
    } catch (e) {
        dispatch(disposalFailure(e.message));
        return false;
    }
};

// ordem: peças -> history -> apagar o intake (o veículo só sai no fim)
export const discardVehicle = async (vehicle, dispatch) => {
    dispatch(disposalStarted());
    try {
        if (vehicle.parts.length > 0) await transfer(vehicle, vehicle.parts, [], dispatch);
        await addToHistory(vehicle);
        try {
            await deleteIntake(vehicle._id);
        } catch (e) {
            throw new Error(
                `The vehicle is already in History but is still in the Registry. Check restdb before retrying. (${e.message})`
            );
        }
        dispatch(vehicleDiscarded(vehicle._id));
        return true;
    } catch (e) {
        dispatch(disposalFailure(e.message));
        return false;
    }
};