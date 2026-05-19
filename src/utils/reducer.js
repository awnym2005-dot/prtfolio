import { fetchAPI } from './api';

export function initializeTimes(date = new Date()) {
  return fetchAPI(date);
}

export function updateTimes(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      // The payload should be a Date object or date string
      const date = action.payload instanceof Date ? action.payload : new Date(action.payload);
      return fetchAPI(date);
    default:
      return state;
  }
}
