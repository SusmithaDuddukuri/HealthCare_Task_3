export const PAYMENT_STATUS = ['Pending', 'Paid', 'Partially Paid', 'Refunded'];

export function calculateLineTotal(quantity, unitPrice, discount = 0) {
  const gross = Number(quantity || 0) * Number(unitPrice || 0);
  const amount = gross - Number(discount || 0);
  return Math.max(0, Number(amount.toFixed(2)));
}

export function calculateInvoice(lines = [], taxRate = 0) {
  const subtotal = lines.reduce((sum, line) => sum + calculateLineTotal(line.quantity, line.unitPrice, line.discount), 0);
  const tax = Number((subtotal * Number(taxRate || 0) / 100).toFixed(2));
  return { subtotal: Number(subtotal.toFixed(2)), tax, total: Number((subtotal + tax).toFixed(2)) };
}

export function outstandingBalance(invoice) {
  const paid = Number(invoice?.paidAmount || 0);
  const total = Number(invoice?.total || 0);
  return Math.max(0, Number((total - paid).toFixed(2)));
}

export function paymentStatus(invoice) {
  const balance = outstandingBalance(invoice);
  if (invoice?.refunded) return 'Refunded';
  if (balance === 0 && Number(invoice?.total || 0) > 0) return 'Paid';
  if (Number(invoice?.paidAmount || 0) > 0) return 'Partially Paid';
  return 'Pending';
}

export function summarizeRevenue(invoices = []) {
  return invoices.reduce((acc, invoice) => {
    acc.totalInvoiced += Number(invoice.total || 0);
    acc.totalCollected += Number(invoice.paidAmount || 0);
    acc.outstanding += outstandingBalance(invoice);
    return acc;
  }, { totalInvoiced: 0, totalCollected: 0, outstanding: 0 });
}

export function validateInvoice(invoice) {
  const errors = [];
  if (!invoice?.patientId) errors.push('Patient is required');
  if (!Array.isArray(invoice?.lines) || invoice.lines.length === 0) errors.push('At least one billing line is required');
  invoice?.lines?.forEach((line, index) => {
    if (!line.description) errors.push(`Line ${index + 1}: description is required`);
    if (Number(line.quantity) <= 0) errors.push(`Line ${index + 1}: quantity must be greater than zero`);
    if (Number(line.unitPrice) < 0) errors.push(`Line ${index + 1}: unit price cannot be negative`);
  });
  return { valid: errors.length === 0, errors };
}
