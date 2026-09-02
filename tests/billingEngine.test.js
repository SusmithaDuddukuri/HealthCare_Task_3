import { describe, it, expect } from 'vitest';
import { calculateInvoice, paymentStatus, validateInvoice } from '../src/engine/billingEngine';

describe('billingEngine', () => {
  it('calculates invoice totals', () => {
    const result = calculateInvoice([{ quantity: 2, unitPrice: 100, discount: 10 }], 5);
    expect(result.total).toBe(199.5);
  });
  it('detects paid invoice', () => expect(paymentStatus({ total: 100, paidAmount: 100 })).toBe('Paid'));
  it('validates required fields', () => expect(validateInvoice({ lines: [] }).valid).toBe(false));
});
