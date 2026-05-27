export const UPDATE_FIELD_VALUE = 'UPDATE_FIELD_VALUE';
export const SET_ACTIVE_FIELD = 'SET_ACTIVE_FIELD';
export const CLEAR_ACTIVE_FIELD = 'CLEAR_ACTIVE_FIELD';

export const updateFieldValue = (id, value) => ({
  type: UPDATE_FIELD_VALUE,
  payload: { id, value }
});

export const setActiveField = (id) => ({
  type: SET_ACTIVE_FIELD,
  payload: id
});

export const clearActiveField = () => ({
  type: CLEAR_ACTIVE_FIELD
});