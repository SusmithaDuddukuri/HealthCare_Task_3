import { describe, it, expect } from 'vitest';
import { filterPatients } from '../src/engine/patientEngine';

const patients = [
  { id: '1', firstName: 'Alice', lastName: 'Smith', mrn: 'MRN001', phone: '111', email: 'alice@example.com' },
  { id: '2', firstName: 'Bob', lastName: 'Jones', mrn: 'MRN002', phone: '222', email: 'bob@example.com' }
];

describe('patientEngine', () => {
  it('filters by first name', () => expect(filterPatients(patients, 'alice')).toHaveLength(1));
  it('filters by MRN', () => expect(filterPatients(patients, 'MRN002')).toHaveLength(1));
  it('returns all for empty query', () => expect(filterPatients(patients, '')).toHaveLength(2));
});
