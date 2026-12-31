export const initialState = {
    intake: { loading: false, error: null, vehicle: null, saved: false, salvageable: null },
    parts: { loading: false, error: null, items: null, selected: [] },
    registry: { loading: false, error: null, data: [] },
    inventory: { loading: false, error: null, data: [] },
    history: { loading: false, error: null, data: [] },
    disposal: { loading: false, error: null },
};