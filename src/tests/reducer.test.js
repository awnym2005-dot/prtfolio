import { describe, it, expect } from 'vitest';
import { initializeTimes, updateTimes } from '../utils/reducer';

describe('Booking Times Reducer', () => {
  it('initializeTimes returns a non-empty array of times', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  it('updateTimes returns available times for a given date action', () => {
    const initialState = [];
    const dateStr = '2026-05-20';
    const action = { type: 'UPDATE_TIMES', payload: dateStr };
    
    const newState = updateTimes(initialState, action);
    
    expect(Array.isArray(newState)).toBe(true);
    expect(newState.length).toBeGreaterThan(0);
  });

  it('updateTimes returns the original state if action type is unknown', () => {
    const initialState = ['17:00', '18:00'];
    const action = { type: 'UNKNOWN_ACTION', payload: '2026-05-20' };
    
    const newState = updateTimes(initialState, action);
    
    expect(newState).toBe(initialState);
  });
});
