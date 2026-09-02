/** LaboratoryResults domain service for VitaCare healthcare operations. */
export const LaboratoryResultsFields = ["resultId", "orderId", "patientId", "testName", "value", "unit", "referenceRange"];
export const LaboratoryResultsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createLaboratoryResults(input = {}) {
  const now = new Date().toISOString();
  return {
    resultId: input.resultId ?? null,
    orderId: input.orderId ?? null,
    patientId: input.patientId ?? null,
    testName: input.testName ?? null,
    value: input.value ?? null,
    unit: input.unit ?? null,
    referenceRange: input.referenceRange ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeLaboratoryResults(record = {}) {
  const normalized = createLaboratoryResults(record);
  if (typeof normalized.resultId === "string") normalized.resultId = normalized.resultId.trim();
  if (typeof normalized.orderId === "string") normalized.orderId = normalized.orderId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.testName === "string") normalized.testName = normalized.testName.trim();
  if (typeof normalized.value === "string") normalized.value = normalized.value.trim();
  if (typeof normalized.unit === "string") normalized.unit = normalized.unit.trim();
  if (typeof normalized.referenceRange === "string") normalized.referenceRange = normalized.referenceRange.trim();
  return normalized;
}
export function validateLaboratoryResults(record = {}) {
  const errors = {};
  if (record.resultId === null || record.resultId === undefined || record.resultId === "") errors.resultId = "resultId is required";
  if (record.orderId === null || record.orderId === undefined || record.orderId === "") errors.orderId = "orderId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.testName === null || record.testName === undefined || record.testName === "") errors.testName = "testName is required";
  if (record.value === null || record.value === undefined || record.value === "") errors.value = "value is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleLaboratoryResultsRecords = [
  {
    resultId: "RESULTID-0001",
    orderId: "ORDERID-0001",
    patientId: "PATIENTID-0001",
    testName: `testName-$1`,
    value: `Value-$1`,
    unit: `unit-$1`,
    referenceRange: `referenceRange-$1`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0002",
    orderId: "ORDERID-0002",
    patientId: "PATIENTID-0002",
    testName: `testName-$2`,
    value: `Value-$2`,
    unit: `unit-$2`,
    referenceRange: `referenceRange-$2`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0003",
    orderId: "ORDERID-0003",
    patientId: "PATIENTID-0003",
    testName: `testName-$3`,
    value: `Value-$3`,
    unit: `unit-$3`,
    referenceRange: `referenceRange-$3`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0004",
    orderId: "ORDERID-0004",
    patientId: "PATIENTID-0004",
    testName: `testName-$4`,
    value: `Value-$4`,
    unit: `unit-$4`,
    referenceRange: `referenceRange-$4`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0005",
    orderId: "ORDERID-0005",
    patientId: "PATIENTID-0005",
    testName: `testName-$5`,
    value: `Value-$5`,
    unit: `unit-$5`,
    referenceRange: `referenceRange-$5`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0006",
    orderId: "ORDERID-0006",
    patientId: "PATIENTID-0006",
    testName: `testName-$6`,
    value: `Value-$6`,
    unit: `unit-$6`,
    referenceRange: `referenceRange-$6`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0007",
    orderId: "ORDERID-0007",
    patientId: "PATIENTID-0007",
    testName: `testName-$7`,
    value: `Value-$7`,
    unit: `unit-$7`,
    referenceRange: `referenceRange-$7`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0008",
    orderId: "ORDERID-0008",
    patientId: "PATIENTID-0008",
    testName: `testName-$8`,
    value: `Value-$8`,
    unit: `unit-$8`,
    referenceRange: `referenceRange-$8`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0009",
    orderId: "ORDERID-0009",
    patientId: "PATIENTID-0009",
    testName: `testName-$9`,
    value: `Value-$9`,
    unit: `unit-$9`,
    referenceRange: `referenceRange-$9`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0010",
    orderId: "ORDERID-0010",
    patientId: "PATIENTID-0010",
    testName: `testName-$10`,
    value: `Value-$10`,
    unit: `unit-$10`,
    referenceRange: `referenceRange-$10`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0011",
    orderId: "ORDERID-0011",
    patientId: "PATIENTID-0011",
    testName: `testName-$11`,
    value: `Value-$11`,
    unit: `unit-$11`,
    referenceRange: `referenceRange-$11`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0012",
    orderId: "ORDERID-0012",
    patientId: "PATIENTID-0012",
    testName: `testName-$12`,
    value: `Value-$12`,
    unit: `unit-$12`,
    referenceRange: `referenceRange-$12`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0013",
    orderId: "ORDERID-0013",
    patientId: "PATIENTID-0013",
    testName: `testName-$13`,
    value: `Value-$13`,
    unit: `unit-$13`,
    referenceRange: `referenceRange-$13`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0014",
    orderId: "ORDERID-0014",
    patientId: "PATIENTID-0014",
    testName: `testName-$14`,
    value: `Value-$14`,
    unit: `unit-$14`,
    referenceRange: `referenceRange-$14`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0015",
    orderId: "ORDERID-0015",
    patientId: "PATIENTID-0015",
    testName: `testName-$15`,
    value: `Value-$15`,
    unit: `unit-$15`,
    referenceRange: `referenceRange-$15`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0016",
    orderId: "ORDERID-0016",
    patientId: "PATIENTID-0016",
    testName: `testName-$16`,
    value: `Value-$16`,
    unit: `unit-$16`,
    referenceRange: `referenceRange-$16`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0017",
    orderId: "ORDERID-0017",
    patientId: "PATIENTID-0017",
    testName: `testName-$17`,
    value: `Value-$17`,
    unit: `unit-$17`,
    referenceRange: `referenceRange-$17`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0018",
    orderId: "ORDERID-0018",
    patientId: "PATIENTID-0018",
    testName: `testName-$18`,
    value: `Value-$18`,
    unit: `unit-$18`,
    referenceRange: `referenceRange-$18`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0019",
    orderId: "ORDERID-0019",
    patientId: "PATIENTID-0019",
    testName: `testName-$19`,
    value: `Value-$19`,
    unit: `unit-$19`,
    referenceRange: `referenceRange-$19`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0020",
    orderId: "ORDERID-0020",
    patientId: "PATIENTID-0020",
    testName: `testName-$20`,
    value: `Value-$20`,
    unit: `unit-$20`,
    referenceRange: `referenceRange-$20`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0021",
    orderId: "ORDERID-0021",
    patientId: "PATIENTID-0021",
    testName: `testName-$21`,
    value: `Value-$21`,
    unit: `unit-$21`,
    referenceRange: `referenceRange-$21`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0022",
    orderId: "ORDERID-0022",
    patientId: "PATIENTID-0022",
    testName: `testName-$22`,
    value: `Value-$22`,
    unit: `unit-$22`,
    referenceRange: `referenceRange-$22`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0023",
    orderId: "ORDERID-0023",
    patientId: "PATIENTID-0023",
    testName: `testName-$23`,
    value: `Value-$23`,
    unit: `unit-$23`,
    referenceRange: `referenceRange-$23`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0024",
    orderId: "ORDERID-0024",
    patientId: "PATIENTID-0024",
    testName: `testName-$24`,
    value: `Value-$24`,
    unit: `unit-$24`,
    referenceRange: `referenceRange-$24`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0025",
    orderId: "ORDERID-0025",
    patientId: "PATIENTID-0025",
    testName: `testName-$25`,
    value: `Value-$25`,
    unit: `unit-$25`,
    referenceRange: `referenceRange-$25`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0026",
    orderId: "ORDERID-0026",
    patientId: "PATIENTID-0026",
    testName: `testName-$26`,
    value: `Value-$26`,
    unit: `unit-$26`,
    referenceRange: `referenceRange-$26`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0027",
    orderId: "ORDERID-0027",
    patientId: "PATIENTID-0027",
    testName: `testName-$27`,
    value: `Value-$27`,
    unit: `unit-$27`,
    referenceRange: `referenceRange-$27`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0028",
    orderId: "ORDERID-0028",
    patientId: "PATIENTID-0028",
    testName: `testName-$28`,
    value: `Value-$28`,
    unit: `unit-$28`,
    referenceRange: `referenceRange-$28`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0029",
    orderId: "ORDERID-0029",
    patientId: "PATIENTID-0029",
    testName: `testName-$29`,
    value: `Value-$29`,
    unit: `unit-$29`,
    referenceRange: `referenceRange-$29`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0030",
    orderId: "ORDERID-0030",
    patientId: "PATIENTID-0030",
    testName: `testName-$30`,
    value: `Value-$30`,
    unit: `unit-$30`,
    referenceRange: `referenceRange-$30`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0031",
    orderId: "ORDERID-0031",
    patientId: "PATIENTID-0031",
    testName: `testName-$31`,
    value: `Value-$31`,
    unit: `unit-$31`,
    referenceRange: `referenceRange-$31`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0032",
    orderId: "ORDERID-0032",
    patientId: "PATIENTID-0032",
    testName: `testName-$32`,
    value: `Value-$32`,
    unit: `unit-$32`,
    referenceRange: `referenceRange-$32`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0033",
    orderId: "ORDERID-0033",
    patientId: "PATIENTID-0033",
    testName: `testName-$33`,
    value: `Value-$33`,
    unit: `unit-$33`,
    referenceRange: `referenceRange-$33`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0034",
    orderId: "ORDERID-0034",
    patientId: "PATIENTID-0034",
    testName: `testName-$34`,
    value: `Value-$34`,
    unit: `unit-$34`,
    referenceRange: `referenceRange-$34`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0035",
    orderId: "ORDERID-0035",
    patientId: "PATIENTID-0035",
    testName: `testName-$35`,
    value: `Value-$35`,
    unit: `unit-$35`,
    referenceRange: `referenceRange-$35`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0036",
    orderId: "ORDERID-0036",
    patientId: "PATIENTID-0036",
    testName: `testName-$36`,
    value: `Value-$36`,
    unit: `unit-$36`,
    referenceRange: `referenceRange-$36`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0037",
    orderId: "ORDERID-0037",
    patientId: "PATIENTID-0037",
    testName: `testName-$37`,
    value: `Value-$37`,
    unit: `unit-$37`,
    referenceRange: `referenceRange-$37`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0038",
    orderId: "ORDERID-0038",
    patientId: "PATIENTID-0038",
    testName: `testName-$38`,
    value: `Value-$38`,
    unit: `unit-$38`,
    referenceRange: `referenceRange-$38`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0039",
    orderId: "ORDERID-0039",
    patientId: "PATIENTID-0039",
    testName: `testName-$39`,
    value: `Value-$39`,
    unit: `unit-$39`,
    referenceRange: `referenceRange-$39`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0040",
    orderId: "ORDERID-0040",
    patientId: "PATIENTID-0040",
    testName: `testName-$40`,
    value: `Value-$40`,
    unit: `unit-$40`,
    referenceRange: `referenceRange-$40`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0041",
    orderId: "ORDERID-0041",
    patientId: "PATIENTID-0041",
    testName: `testName-$41`,
    value: `Value-$41`,
    unit: `unit-$41`,
    referenceRange: `referenceRange-$41`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0042",
    orderId: "ORDERID-0042",
    patientId: "PATIENTID-0042",
    testName: `testName-$42`,
    value: `Value-$42`,
    unit: `unit-$42`,
    referenceRange: `referenceRange-$42`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0043",
    orderId: "ORDERID-0043",
    patientId: "PATIENTID-0043",
    testName: `testName-$43`,
    value: `Value-$43`,
    unit: `unit-$43`,
    referenceRange: `referenceRange-$43`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0044",
    orderId: "ORDERID-0044",
    patientId: "PATIENTID-0044",
    testName: `testName-$44`,
    value: `Value-$44`,
    unit: `unit-$44`,
    referenceRange: `referenceRange-$44`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0045",
    orderId: "ORDERID-0045",
    patientId: "PATIENTID-0045",
    testName: `testName-$45`,
    value: `Value-$45`,
    unit: `unit-$45`,
    referenceRange: `referenceRange-$45`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0046",
    orderId: "ORDERID-0046",
    patientId: "PATIENTID-0046",
    testName: `testName-$46`,
    value: `Value-$46`,
    unit: `unit-$46`,
    referenceRange: `referenceRange-$46`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0047",
    orderId: "ORDERID-0047",
    patientId: "PATIENTID-0047",
    testName: `testName-$47`,
    value: `Value-$47`,
    unit: `unit-$47`,
    referenceRange: `referenceRange-$47`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0048",
    orderId: "ORDERID-0048",
    patientId: "PATIENTID-0048",
    testName: `testName-$48`,
    value: `Value-$48`,
    unit: `unit-$48`,
    referenceRange: `referenceRange-$48`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0049",
    orderId: "ORDERID-0049",
    patientId: "PATIENTID-0049",
    testName: `testName-$49`,
    value: `Value-$49`,
    unit: `unit-$49`,
    referenceRange: `referenceRange-$49`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0050",
    orderId: "ORDERID-0050",
    patientId: "PATIENTID-0050",
    testName: `testName-$50`,
    value: `Value-$50`,
    unit: `unit-$50`,
    referenceRange: `referenceRange-$50`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0051",
    orderId: "ORDERID-0051",
    patientId: "PATIENTID-0051",
    testName: `testName-$51`,
    value: `Value-$51`,
    unit: `unit-$51`,
    referenceRange: `referenceRange-$51`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0052",
    orderId: "ORDERID-0052",
    patientId: "PATIENTID-0052",
    testName: `testName-$52`,
    value: `Value-$52`,
    unit: `unit-$52`,
    referenceRange: `referenceRange-$52`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0053",
    orderId: "ORDERID-0053",
    patientId: "PATIENTID-0053",
    testName: `testName-$53`,
    value: `Value-$53`,
    unit: `unit-$53`,
    referenceRange: `referenceRange-$53`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0054",
    orderId: "ORDERID-0054",
    patientId: "PATIENTID-0054",
    testName: `testName-$54`,
    value: `Value-$54`,
    unit: `unit-$54`,
    referenceRange: `referenceRange-$54`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0055",
    orderId: "ORDERID-0055",
    patientId: "PATIENTID-0055",
    testName: `testName-$55`,
    value: `Value-$55`,
    unit: `unit-$55`,
    referenceRange: `referenceRange-$55`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0056",
    orderId: "ORDERID-0056",
    patientId: "PATIENTID-0056",
    testName: `testName-$56`,
    value: `Value-$56`,
    unit: `unit-$56`,
    referenceRange: `referenceRange-$56`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0057",
    orderId: "ORDERID-0057",
    patientId: "PATIENTID-0057",
    testName: `testName-$57`,
    value: `Value-$57`,
    unit: `unit-$57`,
    referenceRange: `referenceRange-$57`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0058",
    orderId: "ORDERID-0058",
    patientId: "PATIENTID-0058",
    testName: `testName-$58`,
    value: `Value-$58`,
    unit: `unit-$58`,
    referenceRange: `referenceRange-$58`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0059",
    orderId: "ORDERID-0059",
    patientId: "PATIENTID-0059",
    testName: `testName-$59`,
    value: `Value-$59`,
    unit: `unit-$59`,
    referenceRange: `referenceRange-$59`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    resultId: "RESULTID-0060",
    orderId: "ORDERID-0060",
    patientId: "PATIENTID-0060",
    testName: `testName-$60`,
    value: `Value-$60`,
    unit: `unit-$60`,
    referenceRange: `referenceRange-$60`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findLaboratoryResultsById(records, id) {
  return records.find(record => record.resultId === id) ?? null;
}
export function filterLaboratoryResults(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchLaboratoryResults(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortLaboratoryResults(records, field = "resultId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateLaboratoryResults(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeLaboratoryResults(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateLaboratoryResults(records, id, patch = {}) {
  return records.map(record => record.resultId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeLaboratoryResults(records, id) {
  return records.filter(record => record.resultId !== id);
}
export function upsertLaboratoryResults(records, record) {
  const existing = findLaboratoryResultsById(records, record.resultId);
  return existing ? updateLaboratoryResults(records, record.resultId, record) : [...records, normalizeLaboratoryResults(record)];
}
export function groupLaboratoryResultsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countLaboratoryResultsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupLaboratoryResultsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapLaboratoryResultsToOptions(records, labelField = "orderId") {
  return records.map(record => ({ value: record.resultId, label: String(record[labelField] ?? record.resultId) }));
}
export function mergeLaboratoryResultsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.resultId === record.resultId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditLaboratoryResultsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateLaboratoryResultsCompleteness(record = {}) {
  const required = ["resultId", "orderId", "patientId", "testName", "value"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1LaboratoryResults(record = {}) {
  const score = [record.orderId, record.patientId].filter(Boolean).length;
  return { rule: "laboratory_results-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2LaboratoryResults(record = {}) {
  const score = [record.patientId, record.testName].filter(Boolean).length;
  return { rule: "laboratory_results-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3LaboratoryResults(record = {}) {
  const score = [record.testName, record.value].filter(Boolean).length;
  return { rule: "laboratory_results-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4LaboratoryResults(record = {}) {
  const score = [record.value, record.unit].filter(Boolean).length;
  return { rule: "laboratory_results-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5LaboratoryResults(record = {}) {
  const score = [record.unit, record.referenceRange].filter(Boolean).length;
  return { rule: "laboratory_results-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6LaboratoryResults(record = {}) {
  const score = [record.referenceRange, record.resultId].filter(Boolean).length;
  return { rule: "laboratory_results-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7LaboratoryResults(record = {}) {
  const score = [record.resultId, record.orderId].filter(Boolean).length;
  return { rule: "laboratory_results-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8LaboratoryResults(record = {}) {
  const score = [record.orderId, record.patientId].filter(Boolean).length;
  return { rule: "laboratory_results-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9LaboratoryResults(record = {}) {
  const score = [record.patientId, record.testName].filter(Boolean).length;
  return { rule: "laboratory_results-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10LaboratoryResults(record = {}) {
  const score = [record.testName, record.value].filter(Boolean).length;
  return { rule: "laboratory_results-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11LaboratoryResults(record = {}) {
  const score = [record.value, record.unit].filter(Boolean).length;
  return { rule: "laboratory_results-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12LaboratoryResults(record = {}) {
  const score = [record.unit, record.referenceRange].filter(Boolean).length;
  return { rule: "laboratory_results-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
