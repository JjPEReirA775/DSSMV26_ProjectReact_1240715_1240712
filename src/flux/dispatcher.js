import { useReducer } from 'react';
import reducer from './reducer';
import { initialState } from './initialState';

export function useDispatcher() {
    return useReducer(reducer, initialState);   // devolve [state, dispatch]
}