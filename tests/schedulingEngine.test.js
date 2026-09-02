import { describe, it, expect } from 'vitest';
import { advanceAppointment, nextStatus } from '../src/engine/schedulingEngine';

describe('schedulingEngine', () => {
  it('returns the next status', () => expect(nextStatus('Scheduled')).toBe('Checked-In'));
  it('advances an appointment object', () => expect(advanceAppointment({ id: 'a1', status: 'Checked-In' }).status).toBe('In Progress'));
  it('keeps terminal status unchanged', () => expect(nextStatus('Completed')).toBe('Completed'));
});
