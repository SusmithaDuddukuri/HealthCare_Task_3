/** TreatmentOrders domain service for VitaCare healthcare operations. */
export const TreatmentOrdersFields = ["orderId", "patientId", "providerId", "treatment", "frequency", "startDate", "status"];
export const TreatmentOrdersStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createTreatmentOrders(input = {}) {
  const now = new Date().toISOString();
  return {
    orderId: input.orderId ?? null,
    patientId: input.patientId ?? null,
    providerId: input.providerId ?? null,
    treatment: input.treatment ?? null,
    frequency: input.frequency ?? null,
    startDate: input.startDate ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeTreatmentOrders(record = {}) {
  const normalized = createTreatmentOrders(record);
  if (typeof normalized.orderId === "string") normalized.orderId = normalized.orderId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.treatment === "string") normalized.treatment = normalized.treatment.trim();
  if (typeof normalized.frequency === "string") normalized.frequency = normalized.frequency.trim();
  if (typeof normalized.startDate === "string") normalized.startDate = normalized.startDate.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateTreatmentOrders(record = {}) {
  const errors = {};
  if (record.orderId === null || record.orderId === undefined || record.orderId === "") errors.orderId = "orderId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.treatment === null || record.treatment === undefined || record.treatment === "") errors.treatment = "treatment is required";
  if (record.frequency === null || record.frequency === undefined || record.frequency === "") errors.frequency = "frequency is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleTreatmentOrdersRecords = [
  {
    orderId: "ORDERID-0001",
    patientId: "PATIENTID-0001",
    providerId: "PROVIDERID-0001",
    treatment: `treatment $1`,
    frequency: `frequency-$1`,
    startDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0002",
    patientId: "PATIENTID-0002",
    providerId: "PROVIDERID-0002",
    treatment: `treatment $2`,
    frequency: `frequency-$2`,
    startDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0003",
    patientId: "PATIENTID-0003",
    providerId: "PROVIDERID-0003",
    treatment: `treatment $3`,
    frequency: `frequency-$3`,
    startDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0004",
    patientId: "PATIENTID-0004",
    providerId: "PROVIDERID-0004",
    treatment: `treatment $4`,
    frequency: `frequency-$4`,
    startDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0005",
    patientId: "PATIENTID-0005",
    providerId: "PROVIDERID-0005",
    treatment: `treatment $5`,
    frequency: `frequency-$5`,
    startDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0006",
    patientId: "PATIENTID-0006",
    providerId: "PROVIDERID-0006",
    treatment: `treatment $6`,
    frequency: `frequency-$6`,
    startDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0007",
    patientId: "PATIENTID-0007",
    providerId: "PROVIDERID-0007",
    treatment: `treatment $7`,
    frequency: `frequency-$7`,
    startDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0008",
    patientId: "PATIENTID-0008",
    providerId: "PROVIDERID-0008",
    treatment: `treatment $8`,
    frequency: `frequency-$8`,
    startDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0009",
    patientId: "PATIENTID-0009",
    providerId: "PROVIDERID-0009",
    treatment: `treatment $9`,
    frequency: `frequency-$9`,
    startDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0010",
    patientId: "PATIENTID-0010",
    providerId: "PROVIDERID-0010",
    treatment: `treatment $10`,
    frequency: `frequency-$10`,
    startDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0011",
    patientId: "PATIENTID-0011",
    providerId: "PROVIDERID-0011",
    treatment: `treatment $11`,
    frequency: `frequency-$11`,
    startDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0012",
    patientId: "PATIENTID-0012",
    providerId: "PROVIDERID-0012",
    treatment: `treatment $12`,
    frequency: `frequency-$12`,
    startDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0013",
    patientId: "PATIENTID-0013",
    providerId: "PROVIDERID-0013",
    treatment: `treatment $13`,
    frequency: `frequency-$13`,
    startDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0014",
    patientId: "PATIENTID-0014",
    providerId: "PROVIDERID-0014",
    treatment: `treatment $14`,
    frequency: `frequency-$14`,
    startDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0015",
    patientId: "PATIENTID-0015",
    providerId: "PROVIDERID-0015",
    treatment: `treatment $15`,
    frequency: `frequency-$15`,
    startDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0016",
    patientId: "PATIENTID-0016",
    providerId: "PROVIDERID-0016",
    treatment: `treatment $16`,
    frequency: `frequency-$16`,
    startDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0017",
    patientId: "PATIENTID-0017",
    providerId: "PROVIDERID-0017",
    treatment: `treatment $17`,
    frequency: `frequency-$17`,
    startDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0018",
    patientId: "PATIENTID-0018",
    providerId: "PROVIDERID-0018",
    treatment: `treatment $18`,
    frequency: `frequency-$18`,
    startDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0019",
    patientId: "PATIENTID-0019",
    providerId: "PROVIDERID-0019",
    treatment: `treatment $19`,
    frequency: `frequency-$19`,
    startDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0020",
    patientId: "PATIENTID-0020",
    providerId: "PROVIDERID-0020",
    treatment: `treatment $20`,
    frequency: `frequency-$20`,
    startDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0021",
    patientId: "PATIENTID-0021",
    providerId: "PROVIDERID-0021",
    treatment: `treatment $21`,
    frequency: `frequency-$21`,
    startDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0022",
    patientId: "PATIENTID-0022",
    providerId: "PROVIDERID-0022",
    treatment: `treatment $22`,
    frequency: `frequency-$22`,
    startDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0023",
    patientId: "PATIENTID-0023",
    providerId: "PROVIDERID-0023",
    treatment: `treatment $23`,
    frequency: `frequency-$23`,
    startDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0024",
    patientId: "PATIENTID-0024",
    providerId: "PROVIDERID-0024",
    treatment: `treatment $24`,
    frequency: `frequency-$24`,
    startDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0025",
    patientId: "PATIENTID-0025",
    providerId: "PROVIDERID-0025",
    treatment: `treatment $25`,
    frequency: `frequency-$25`,
    startDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0026",
    patientId: "PATIENTID-0026",
    providerId: "PROVIDERID-0026",
    treatment: `treatment $26`,
    frequency: `frequency-$26`,
    startDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0027",
    patientId: "PATIENTID-0027",
    providerId: "PROVIDERID-0027",
    treatment: `treatment $27`,
    frequency: `frequency-$27`,
    startDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0028",
    patientId: "PATIENTID-0028",
    providerId: "PROVIDERID-0028",
    treatment: `treatment $28`,
    frequency: `frequency-$28`,
    startDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0029",
    patientId: "PATIENTID-0029",
    providerId: "PROVIDERID-0029",
    treatment: `treatment $29`,
    frequency: `frequency-$29`,
    startDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0030",
    patientId: "PATIENTID-0030",
    providerId: "PROVIDERID-0030",
    treatment: `treatment $30`,
    frequency: `frequency-$30`,
    startDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0031",
    patientId: "PATIENTID-0031",
    providerId: "PROVIDERID-0031",
    treatment: `treatment $31`,
    frequency: `frequency-$31`,
    startDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0032",
    patientId: "PATIENTID-0032",
    providerId: "PROVIDERID-0032",
    treatment: `treatment $32`,
    frequency: `frequency-$32`,
    startDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0033",
    patientId: "PATIENTID-0033",
    providerId: "PROVIDERID-0033",
    treatment: `treatment $33`,
    frequency: `frequency-$33`,
    startDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0034",
    patientId: "PATIENTID-0034",
    providerId: "PROVIDERID-0034",
    treatment: `treatment $34`,
    frequency: `frequency-$34`,
    startDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0035",
    patientId: "PATIENTID-0035",
    providerId: "PROVIDERID-0035",
    treatment: `treatment $35`,
    frequency: `frequency-$35`,
    startDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0036",
    patientId: "PATIENTID-0036",
    providerId: "PROVIDERID-0036",
    treatment: `treatment $36`,
    frequency: `frequency-$36`,
    startDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0037",
    patientId: "PATIENTID-0037",
    providerId: "PROVIDERID-0037",
    treatment: `treatment $37`,
    frequency: `frequency-$37`,
    startDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0038",
    patientId: "PATIENTID-0038",
    providerId: "PROVIDERID-0038",
    treatment: `treatment $38`,
    frequency: `frequency-$38`,
    startDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0039",
    patientId: "PATIENTID-0039",
    providerId: "PROVIDERID-0039",
    treatment: `treatment $39`,
    frequency: `frequency-$39`,
    startDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0040",
    patientId: "PATIENTID-0040",
    providerId: "PROVIDERID-0040",
    treatment: `treatment $40`,
    frequency: `frequency-$40`,
    startDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0041",
    patientId: "PATIENTID-0041",
    providerId: "PROVIDERID-0041",
    treatment: `treatment $41`,
    frequency: `frequency-$41`,
    startDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0042",
    patientId: "PATIENTID-0042",
    providerId: "PROVIDERID-0042",
    treatment: `treatment $42`,
    frequency: `frequency-$42`,
    startDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0043",
    patientId: "PATIENTID-0043",
    providerId: "PROVIDERID-0043",
    treatment: `treatment $43`,
    frequency: `frequency-$43`,
    startDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0044",
    patientId: "PATIENTID-0044",
    providerId: "PROVIDERID-0044",
    treatment: `treatment $44`,
    frequency: `frequency-$44`,
    startDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0045",
    patientId: "PATIENTID-0045",
    providerId: "PROVIDERID-0045",
    treatment: `treatment $45`,
    frequency: `frequency-$45`,
    startDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0046",
    patientId: "PATIENTID-0046",
    providerId: "PROVIDERID-0046",
    treatment: `treatment $46`,
    frequency: `frequency-$46`,
    startDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0047",
    patientId: "PATIENTID-0047",
    providerId: "PROVIDERID-0047",
    treatment: `treatment $47`,
    frequency: `frequency-$47`,
    startDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0048",
    patientId: "PATIENTID-0048",
    providerId: "PROVIDERID-0048",
    treatment: `treatment $48`,
    frequency: `frequency-$48`,
    startDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0049",
    patientId: "PATIENTID-0049",
    providerId: "PROVIDERID-0049",
    treatment: `treatment $49`,
    frequency: `frequency-$49`,
    startDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0050",
    patientId: "PATIENTID-0050",
    providerId: "PROVIDERID-0050",
    treatment: `treatment $50`,
    frequency: `frequency-$50`,
    startDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0051",
    patientId: "PATIENTID-0051",
    providerId: "PROVIDERID-0051",
    treatment: `treatment $51`,
    frequency: `frequency-$51`,
    startDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0052",
    patientId: "PATIENTID-0052",
    providerId: "PROVIDERID-0052",
    treatment: `treatment $52`,
    frequency: `frequency-$52`,
    startDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0053",
    patientId: "PATIENTID-0053",
    providerId: "PROVIDERID-0053",
    treatment: `treatment $53`,
    frequency: `frequency-$53`,
    startDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0054",
    patientId: "PATIENTID-0054",
    providerId: "PROVIDERID-0054",
    treatment: `treatment $54`,
    frequency: `frequency-$54`,
    startDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0055",
    patientId: "PATIENTID-0055",
    providerId: "PROVIDERID-0055",
    treatment: `treatment $55`,
    frequency: `frequency-$55`,
    startDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0056",
    patientId: "PATIENTID-0056",
    providerId: "PROVIDERID-0056",
    treatment: `treatment $56`,
    frequency: `frequency-$56`,
    startDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0057",
    patientId: "PATIENTID-0057",
    providerId: "PROVIDERID-0057",
    treatment: `treatment $57`,
    frequency: `frequency-$57`,
    startDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0058",
    patientId: "PATIENTID-0058",
    providerId: "PROVIDERID-0058",
    treatment: `treatment $58`,
    frequency: `frequency-$58`,
    startDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0059",
    patientId: "PATIENTID-0059",
    providerId: "PROVIDERID-0059",
    treatment: `treatment $59`,
    frequency: `frequency-$59`,
    startDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0060",
    patientId: "PATIENTID-0060",
    providerId: "PROVIDERID-0060",
    treatment: `treatment $60`,
    frequency: `frequency-$60`,
    startDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findTreatmentOrdersById(records, id) {
  return records.find(record => record.orderId === id) ?? null;
}
export function filterTreatmentOrders(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchTreatmentOrders(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortTreatmentOrders(records, field = "orderId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateTreatmentOrders(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeTreatmentOrders(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateTreatmentOrders(records, id, patch = {}) {
  return records.map(record => record.orderId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeTreatmentOrders(records, id) {
  return records.filter(record => record.orderId !== id);
}
export function upsertTreatmentOrders(records, record) {
  const existing = findTreatmentOrdersById(records, record.orderId);
  return existing ? updateTreatmentOrders(records, record.orderId, record) : [...records, normalizeTreatmentOrders(record)];
}
export function groupTreatmentOrdersBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countTreatmentOrdersBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupTreatmentOrdersBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapTreatmentOrdersToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.orderId, label: String(record[labelField] ?? record.orderId) }));
}
export function mergeTreatmentOrdersLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.orderId === record.orderId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditTreatmentOrdersChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateTreatmentOrdersCompleteness(record = {}) {
  const required = ["orderId", "patientId", "providerId", "treatment", "frequency"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1TreatmentOrders(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "treatment_orders-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2TreatmentOrders(record = {}) {
  const score = [record.providerId, record.treatment].filter(Boolean).length;
  return { rule: "treatment_orders-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3TreatmentOrders(record = {}) {
  const score = [record.treatment, record.frequency].filter(Boolean).length;
  return { rule: "treatment_orders-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4TreatmentOrders(record = {}) {
  const score = [record.frequency, record.startDate].filter(Boolean).length;
  return { rule: "treatment_orders-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5TreatmentOrders(record = {}) {
  const score = [record.startDate, record.status].filter(Boolean).length;
  return { rule: "treatment_orders-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6TreatmentOrders(record = {}) {
  const score = [record.status, record.orderId].filter(Boolean).length;
  return { rule: "treatment_orders-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7TreatmentOrders(record = {}) {
  const score = [record.orderId, record.patientId].filter(Boolean).length;
  return { rule: "treatment_orders-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8TreatmentOrders(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "treatment_orders-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9TreatmentOrders(record = {}) {
  const score = [record.providerId, record.treatment].filter(Boolean).length;
  return { rule: "treatment_orders-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10TreatmentOrders(record = {}) {
  const score = [record.treatment, record.frequency].filter(Boolean).length;
  return { rule: "treatment_orders-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11TreatmentOrders(record = {}) {
  const score = [record.frequency, record.startDate].filter(Boolean).length;
  return { rule: "treatment_orders-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12TreatmentOrders(record = {}) {
  const score = [record.startDate, record.status].filter(Boolean).length;
  return { rule: "treatment_orders-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
