/** Payments domain service for VitaCare healthcare operations. */
export const PaymentsFields = ["paymentId", "invoiceId", "patientId", "amount", "method", "paidAt", "status"];
export const PaymentsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createPayments(input = {}) {
  const now = new Date().toISOString();
  return {
    paymentId: input.paymentId ?? null,
    invoiceId: input.invoiceId ?? null,
    patientId: input.patientId ?? null,
    amount: input.amount ?? null,
    method: input.method ?? null,
    paidAt: input.paidAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizePayments(record = {}) {
  const normalized = createPayments(record);
  if (typeof normalized.paymentId === "string") normalized.paymentId = normalized.paymentId.trim();
  if (typeof normalized.invoiceId === "string") normalized.invoiceId = normalized.invoiceId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.amount === "string") normalized.amount = normalized.amount.trim();
  if (typeof normalized.method === "string") normalized.method = normalized.method.trim();
  if (typeof normalized.paidAt === "string") normalized.paidAt = normalized.paidAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validatePayments(record = {}) {
  const errors = {};
  if (record.paymentId === null || record.paymentId === undefined || record.paymentId === "") errors.paymentId = "paymentId is required";
  if (record.invoiceId === null || record.invoiceId === undefined || record.invoiceId === "") errors.invoiceId = "invoiceId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.amount === null || record.amount === undefined || record.amount === "") errors.amount = "amount is required";
  if (record.method === null || record.method === undefined || record.method === "") errors.method = "method is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const samplePaymentsRecords = [
  {
    paymentId: "PAYMENTID-0001",
    invoiceId: "INVOICEID-0001",
    patientId: "PATIENTID-0001",
    amount: `amount-$1`,
    method: `method-$1`,
    paidAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0002",
    invoiceId: "INVOICEID-0002",
    patientId: "PATIENTID-0002",
    amount: `amount-$2`,
    method: `method-$2`,
    paidAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0003",
    invoiceId: "INVOICEID-0003",
    patientId: "PATIENTID-0003",
    amount: `amount-$3`,
    method: `method-$3`,
    paidAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0004",
    invoiceId: "INVOICEID-0004",
    patientId: "PATIENTID-0004",
    amount: `amount-$4`,
    method: `method-$4`,
    paidAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0005",
    invoiceId: "INVOICEID-0005",
    patientId: "PATIENTID-0005",
    amount: `amount-$5`,
    method: `method-$5`,
    paidAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0006",
    invoiceId: "INVOICEID-0006",
    patientId: "PATIENTID-0006",
    amount: `amount-$6`,
    method: `method-$6`,
    paidAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0007",
    invoiceId: "INVOICEID-0007",
    patientId: "PATIENTID-0007",
    amount: `amount-$7`,
    method: `method-$7`,
    paidAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0008",
    invoiceId: "INVOICEID-0008",
    patientId: "PATIENTID-0008",
    amount: `amount-$8`,
    method: `method-$8`,
    paidAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0009",
    invoiceId: "INVOICEID-0009",
    patientId: "PATIENTID-0009",
    amount: `amount-$9`,
    method: `method-$9`,
    paidAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0010",
    invoiceId: "INVOICEID-0010",
    patientId: "PATIENTID-0010",
    amount: `amount-$10`,
    method: `method-$10`,
    paidAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0011",
    invoiceId: "INVOICEID-0011",
    patientId: "PATIENTID-0011",
    amount: `amount-$11`,
    method: `method-$11`,
    paidAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0012",
    invoiceId: "INVOICEID-0012",
    patientId: "PATIENTID-0012",
    amount: `amount-$12`,
    method: `method-$12`,
    paidAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0013",
    invoiceId: "INVOICEID-0013",
    patientId: "PATIENTID-0013",
    amount: `amount-$13`,
    method: `method-$13`,
    paidAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0014",
    invoiceId: "INVOICEID-0014",
    patientId: "PATIENTID-0014",
    amount: `amount-$14`,
    method: `method-$14`,
    paidAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0015",
    invoiceId: "INVOICEID-0015",
    patientId: "PATIENTID-0015",
    amount: `amount-$15`,
    method: `method-$15`,
    paidAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0016",
    invoiceId: "INVOICEID-0016",
    patientId: "PATIENTID-0016",
    amount: `amount-$16`,
    method: `method-$16`,
    paidAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0017",
    invoiceId: "INVOICEID-0017",
    patientId: "PATIENTID-0017",
    amount: `amount-$17`,
    method: `method-$17`,
    paidAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0018",
    invoiceId: "INVOICEID-0018",
    patientId: "PATIENTID-0018",
    amount: `amount-$18`,
    method: `method-$18`,
    paidAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0019",
    invoiceId: "INVOICEID-0019",
    patientId: "PATIENTID-0019",
    amount: `amount-$19`,
    method: `method-$19`,
    paidAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0020",
    invoiceId: "INVOICEID-0020",
    patientId: "PATIENTID-0020",
    amount: `amount-$20`,
    method: `method-$20`,
    paidAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0021",
    invoiceId: "INVOICEID-0021",
    patientId: "PATIENTID-0021",
    amount: `amount-$21`,
    method: `method-$21`,
    paidAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0022",
    invoiceId: "INVOICEID-0022",
    patientId: "PATIENTID-0022",
    amount: `amount-$22`,
    method: `method-$22`,
    paidAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0023",
    invoiceId: "INVOICEID-0023",
    patientId: "PATIENTID-0023",
    amount: `amount-$23`,
    method: `method-$23`,
    paidAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0024",
    invoiceId: "INVOICEID-0024",
    patientId: "PATIENTID-0024",
    amount: `amount-$24`,
    method: `method-$24`,
    paidAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0025",
    invoiceId: "INVOICEID-0025",
    patientId: "PATIENTID-0025",
    amount: `amount-$25`,
    method: `method-$25`,
    paidAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0026",
    invoiceId: "INVOICEID-0026",
    patientId: "PATIENTID-0026",
    amount: `amount-$26`,
    method: `method-$26`,
    paidAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0027",
    invoiceId: "INVOICEID-0027",
    patientId: "PATIENTID-0027",
    amount: `amount-$27`,
    method: `method-$27`,
    paidAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0028",
    invoiceId: "INVOICEID-0028",
    patientId: "PATIENTID-0028",
    amount: `amount-$28`,
    method: `method-$28`,
    paidAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0029",
    invoiceId: "INVOICEID-0029",
    patientId: "PATIENTID-0029",
    amount: `amount-$29`,
    method: `method-$29`,
    paidAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0030",
    invoiceId: "INVOICEID-0030",
    patientId: "PATIENTID-0030",
    amount: `amount-$30`,
    method: `method-$30`,
    paidAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0031",
    invoiceId: "INVOICEID-0031",
    patientId: "PATIENTID-0031",
    amount: `amount-$31`,
    method: `method-$31`,
    paidAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0032",
    invoiceId: "INVOICEID-0032",
    patientId: "PATIENTID-0032",
    amount: `amount-$32`,
    method: `method-$32`,
    paidAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0033",
    invoiceId: "INVOICEID-0033",
    patientId: "PATIENTID-0033",
    amount: `amount-$33`,
    method: `method-$33`,
    paidAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0034",
    invoiceId: "INVOICEID-0034",
    patientId: "PATIENTID-0034",
    amount: `amount-$34`,
    method: `method-$34`,
    paidAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0035",
    invoiceId: "INVOICEID-0035",
    patientId: "PATIENTID-0035",
    amount: `amount-$35`,
    method: `method-$35`,
    paidAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0036",
    invoiceId: "INVOICEID-0036",
    patientId: "PATIENTID-0036",
    amount: `amount-$36`,
    method: `method-$36`,
    paidAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0037",
    invoiceId: "INVOICEID-0037",
    patientId: "PATIENTID-0037",
    amount: `amount-$37`,
    method: `method-$37`,
    paidAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0038",
    invoiceId: "INVOICEID-0038",
    patientId: "PATIENTID-0038",
    amount: `amount-$38`,
    method: `method-$38`,
    paidAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0039",
    invoiceId: "INVOICEID-0039",
    patientId: "PATIENTID-0039",
    amount: `amount-$39`,
    method: `method-$39`,
    paidAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0040",
    invoiceId: "INVOICEID-0040",
    patientId: "PATIENTID-0040",
    amount: `amount-$40`,
    method: `method-$40`,
    paidAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0041",
    invoiceId: "INVOICEID-0041",
    patientId: "PATIENTID-0041",
    amount: `amount-$41`,
    method: `method-$41`,
    paidAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0042",
    invoiceId: "INVOICEID-0042",
    patientId: "PATIENTID-0042",
    amount: `amount-$42`,
    method: `method-$42`,
    paidAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0043",
    invoiceId: "INVOICEID-0043",
    patientId: "PATIENTID-0043",
    amount: `amount-$43`,
    method: `method-$43`,
    paidAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0044",
    invoiceId: "INVOICEID-0044",
    patientId: "PATIENTID-0044",
    amount: `amount-$44`,
    method: `method-$44`,
    paidAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0045",
    invoiceId: "INVOICEID-0045",
    patientId: "PATIENTID-0045",
    amount: `amount-$45`,
    method: `method-$45`,
    paidAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0046",
    invoiceId: "INVOICEID-0046",
    patientId: "PATIENTID-0046",
    amount: `amount-$46`,
    method: `method-$46`,
    paidAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0047",
    invoiceId: "INVOICEID-0047",
    patientId: "PATIENTID-0047",
    amount: `amount-$47`,
    method: `method-$47`,
    paidAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0048",
    invoiceId: "INVOICEID-0048",
    patientId: "PATIENTID-0048",
    amount: `amount-$48`,
    method: `method-$48`,
    paidAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0049",
    invoiceId: "INVOICEID-0049",
    patientId: "PATIENTID-0049",
    amount: `amount-$49`,
    method: `method-$49`,
    paidAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0050",
    invoiceId: "INVOICEID-0050",
    patientId: "PATIENTID-0050",
    amount: `amount-$50`,
    method: `method-$50`,
    paidAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0051",
    invoiceId: "INVOICEID-0051",
    patientId: "PATIENTID-0051",
    amount: `amount-$51`,
    method: `method-$51`,
    paidAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0052",
    invoiceId: "INVOICEID-0052",
    patientId: "PATIENTID-0052",
    amount: `amount-$52`,
    method: `method-$52`,
    paidAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0053",
    invoiceId: "INVOICEID-0053",
    patientId: "PATIENTID-0053",
    amount: `amount-$53`,
    method: `method-$53`,
    paidAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0054",
    invoiceId: "INVOICEID-0054",
    patientId: "PATIENTID-0054",
    amount: `amount-$54`,
    method: `method-$54`,
    paidAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0055",
    invoiceId: "INVOICEID-0055",
    patientId: "PATIENTID-0055",
    amount: `amount-$55`,
    method: `method-$55`,
    paidAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0056",
    invoiceId: "INVOICEID-0056",
    patientId: "PATIENTID-0056",
    amount: `amount-$56`,
    method: `method-$56`,
    paidAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0057",
    invoiceId: "INVOICEID-0057",
    patientId: "PATIENTID-0057",
    amount: `amount-$57`,
    method: `method-$57`,
    paidAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0058",
    invoiceId: "INVOICEID-0058",
    patientId: "PATIENTID-0058",
    amount: `amount-$58`,
    method: `method-$58`,
    paidAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0059",
    invoiceId: "INVOICEID-0059",
    patientId: "PATIENTID-0059",
    amount: `amount-$59`,
    method: `method-$59`,
    paidAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    paymentId: "PAYMENTID-0060",
    invoiceId: "INVOICEID-0060",
    patientId: "PATIENTID-0060",
    amount: `amount-$60`,
    method: `method-$60`,
    paidAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findPaymentsById(records, id) {
  return records.find(record => record.paymentId === id) ?? null;
}
export function filterPayments(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchPayments(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortPayments(records, field = "paymentId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginatePayments(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizePayments(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updatePayments(records, id, patch = {}) {
  return records.map(record => record.paymentId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removePayments(records, id) {
  return records.filter(record => record.paymentId !== id);
}
export function upsertPayments(records, record) {
  const existing = findPaymentsById(records, record.paymentId);
  return existing ? updatePayments(records, record.paymentId, record) : [...records, normalizePayments(record)];
}
export function groupPaymentsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countPaymentsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupPaymentsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapPaymentsToOptions(records, labelField = "invoiceId") {
  return records.map(record => ({ value: record.paymentId, label: String(record[labelField] ?? record.paymentId) }));
}
export function mergePaymentsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.paymentId === record.paymentId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditPaymentsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculatePaymentsCompleteness(record = {}) {
  const required = ["paymentId", "invoiceId", "patientId", "amount", "method"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Payments(record = {}) {
  const score = [record.invoiceId, record.patientId].filter(Boolean).length;
  return { rule: "payments-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Payments(record = {}) {
  const score = [record.patientId, record.amount].filter(Boolean).length;
  return { rule: "payments-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Payments(record = {}) {
  const score = [record.amount, record.method].filter(Boolean).length;
  return { rule: "payments-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Payments(record = {}) {
  const score = [record.method, record.paidAt].filter(Boolean).length;
  return { rule: "payments-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Payments(record = {}) {
  const score = [record.paidAt, record.status].filter(Boolean).length;
  return { rule: "payments-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Payments(record = {}) {
  const score = [record.status, record.paymentId].filter(Boolean).length;
  return { rule: "payments-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Payments(record = {}) {
  const score = [record.paymentId, record.invoiceId].filter(Boolean).length;
  return { rule: "payments-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Payments(record = {}) {
  const score = [record.invoiceId, record.patientId].filter(Boolean).length;
  return { rule: "payments-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Payments(record = {}) {
  const score = [record.patientId, record.amount].filter(Boolean).length;
  return { rule: "payments-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Payments(record = {}) {
  const score = [record.amount, record.method].filter(Boolean).length;
  return { rule: "payments-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Payments(record = {}) {
  const score = [record.method, record.paidAt].filter(Boolean).length;
  return { rule: "payments-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Payments(record = {}) {
  const score = [record.paidAt, record.status].filter(Boolean).length;
  return { rule: "payments-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
