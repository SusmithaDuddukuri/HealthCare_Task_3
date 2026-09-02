import { describe, it, expect } from 'vitest';
import { bloodPressureCategory, validateVitalRecord } from '../src/engine/recordsEngine';

describe('recordsEngine', () => {
  it('classifies normal blood pressure', () => expect(bloodPressureCategory(118, 76)).toBe('Normal'));
  it('classifies stage 2 blood pressure', () => expect(bloodPressureCategory(150, 95)).toBe('High Stage 2'));
  it('rejects invalid oxygen', () => expect(validateVitalRecord({ patientId: 'p1', oxygen: 120 }).valid).toBe(false));
});
