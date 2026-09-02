/** RadiologyOrders domain service for VitaCare healthcare operations. */
export const RadiologyOrdersFields = ["orderId", "patientId", "providerId", "study", "modality", "priority", "status"];
export const RadiologyOrdersStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createRadiologyOrders(input = {}) {
  const now = new Date().toISOString();
  return {
    orderId: input.orderId ?? null,
    patientId: input.patientId ?? null,
    providerId: input.providerId ?? null,
    study: input.study ?? null,
    modality: input.modality ?? null,
    priority: input.priority ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeRadiologyOrders(record = {}) {
  const normalized = createRadiologyOrders(record);
  if (typeof normalized.orderId === "string") normalized.orderId = normalized.orderId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.study === "string") normalized.study = normalized.study.trim();
  if (typeof normalized.modality === "string") normalized.modality = normalized.modality.trim();
  if (typeof normalized.priority === "string") normalized.priority = normalized.priority.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateRadiologyOrders(record = {}) {
  const errors = {};
  if (record.orderId === null || record.orderId === undefined || record.orderId === "") errors.orderId = "orderId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.study === null || record.study === undefined || record.study === "") errors.study = "study is required";
  if (record.modality === null || record.modality === undefined || record.modality === "") errors.modality = "modality is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleRadiologyOrdersRecords = [
  {
    orderId: "ORDERID-0001",
    patientId: "PATIENTID-0001",
    providerId: "PROVIDERID-0001",
    study: `study $1`,
    modality: `modality-$1`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0002",
    patientId: "PATIENTID-0002",
    providerId: "PROVIDERID-0002",
    study: `study $2`,
    modality: `modality-$2`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0003",
    patientId: "PATIENTID-0003",
    providerId: "PROVIDERID-0003",
    study: `study $3`,
    modality: `modality-$3`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0004",
    patientId: "PATIENTID-0004",
    providerId: "PROVIDERID-0004",
    study: `study $4`,
    modality: `modality-$4`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0005",
    patientId: "PATIENTID-0005",
    providerId: "PROVIDERID-0005",
    study: `study $5`,
    modality: `modality-$5`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0006",
    patientId: "PATIENTID-0006",
    providerId: "PROVIDERID-0006",
    study: `study $6`,
    modality: `modality-$6`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0007",
    patientId: "PATIENTID-0007",
    providerId: "PROVIDERID-0007",
    study: `study $7`,
    modality: `modality-$7`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0008",
    patientId: "PATIENTID-0008",
    providerId: "PROVIDERID-0008",
    study: `study $8`,
    modality: `modality-$8`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0009",
    patientId: "PATIENTID-0009",
    providerId: "PROVIDERID-0009",
    study: `study $9`,
    modality: `modality-$9`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0010",
    patientId: "PATIENTID-0010",
    providerId: "PROVIDERID-0010",
    study: `study $10`,
    modality: `modality-$10`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0011",
    patientId: "PATIENTID-0011",
    providerId: "PROVIDERID-0011",
    study: `study $11`,
    modality: `modality-$11`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0012",
    patientId: "PATIENTID-0012",
    providerId: "PROVIDERID-0012",
    study: `study $12`,
    modality: `modality-$12`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0013",
    patientId: "PATIENTID-0013",
    providerId: "PROVIDERID-0013",
    study: `study $13`,
    modality: `modality-$13`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0014",
    patientId: "PATIENTID-0014",
    providerId: "PROVIDERID-0014",
    study: `study $14`,
    modality: `modality-$14`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0015",
    patientId: "PATIENTID-0015",
    providerId: "PROVIDERID-0015",
    study: `study $15`,
    modality: `modality-$15`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0016",
    patientId: "PATIENTID-0016",
    providerId: "PROVIDERID-0016",
    study: `study $16`,
    modality: `modality-$16`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0017",
    patientId: "PATIENTID-0017",
    providerId: "PROVIDERID-0017",
    study: `study $17`,
    modality: `modality-$17`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0018",
    patientId: "PATIENTID-0018",
    providerId: "PROVIDERID-0018",
    study: `study $18`,
    modality: `modality-$18`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0019",
    patientId: "PATIENTID-0019",
    providerId: "PROVIDERID-0019",
    study: `study $19`,
    modality: `modality-$19`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0020",
    patientId: "PATIENTID-0020",
    providerId: "PROVIDERID-0020",
    study: `study $20`,
    modality: `modality-$20`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0021",
    patientId: "PATIENTID-0021",
    providerId: "PROVIDERID-0021",
    study: `study $21`,
    modality: `modality-$21`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0022",
    patientId: "PATIENTID-0022",
    providerId: "PROVIDERID-0022",
    study: `study $22`,
    modality: `modality-$22`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0023",
    patientId: "PATIENTID-0023",
    providerId: "PROVIDERID-0023",
    study: `study $23`,
    modality: `modality-$23`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0024",
    patientId: "PATIENTID-0024",
    providerId: "PROVIDERID-0024",
    study: `study $24`,
    modality: `modality-$24`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0025",
    patientId: "PATIENTID-0025",
    providerId: "PROVIDERID-0025",
    study: `study $25`,
    modality: `modality-$25`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0026",
    patientId: "PATIENTID-0026",
    providerId: "PROVIDERID-0026",
    study: `study $26`,
    modality: `modality-$26`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0027",
    patientId: "PATIENTID-0027",
    providerId: "PROVIDERID-0027",
    study: `study $27`,
    modality: `modality-$27`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0028",
    patientId: "PATIENTID-0028",
    providerId: "PROVIDERID-0028",
    study: `study $28`,
    modality: `modality-$28`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0029",
    patientId: "PATIENTID-0029",
    providerId: "PROVIDERID-0029",
    study: `study $29`,
    modality: `modality-$29`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0030",
    patientId: "PATIENTID-0030",
    providerId: "PROVIDERID-0030",
    study: `study $30`,
    modality: `modality-$30`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0031",
    patientId: "PATIENTID-0031",
    providerId: "PROVIDERID-0031",
    study: `study $31`,
    modality: `modality-$31`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0032",
    patientId: "PATIENTID-0032",
    providerId: "PROVIDERID-0032",
    study: `study $32`,
    modality: `modality-$32`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0033",
    patientId: "PATIENTID-0033",
    providerId: "PROVIDERID-0033",
    study: `study $33`,
    modality: `modality-$33`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0034",
    patientId: "PATIENTID-0034",
    providerId: "PROVIDERID-0034",
    study: `study $34`,
    modality: `modality-$34`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0035",
    patientId: "PATIENTID-0035",
    providerId: "PROVIDERID-0035",
    study: `study $35`,
    modality: `modality-$35`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0036",
    patientId: "PATIENTID-0036",
    providerId: "PROVIDERID-0036",
    study: `study $36`,
    modality: `modality-$36`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0037",
    patientId: "PATIENTID-0037",
    providerId: "PROVIDERID-0037",
    study: `study $37`,
    modality: `modality-$37`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0038",
    patientId: "PATIENTID-0038",
    providerId: "PROVIDERID-0038",
    study: `study $38`,
    modality: `modality-$38`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0039",
    patientId: "PATIENTID-0039",
    providerId: "PROVIDERID-0039",
    study: `study $39`,
    modality: `modality-$39`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0040",
    patientId: "PATIENTID-0040",
    providerId: "PROVIDERID-0040",
    study: `study $40`,
    modality: `modality-$40`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0041",
    patientId: "PATIENTID-0041",
    providerId: "PROVIDERID-0041",
    study: `study $41`,
    modality: `modality-$41`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0042",
    patientId: "PATIENTID-0042",
    providerId: "PROVIDERID-0042",
    study: `study $42`,
    modality: `modality-$42`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0043",
    patientId: "PATIENTID-0043",
    providerId: "PROVIDERID-0043",
    study: `study $43`,
    modality: `modality-$43`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0044",
    patientId: "PATIENTID-0044",
    providerId: "PROVIDERID-0044",
    study: `study $44`,
    modality: `modality-$44`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0045",
    patientId: "PATIENTID-0045",
    providerId: "PROVIDERID-0045",
    study: `study $45`,
    modality: `modality-$45`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0046",
    patientId: "PATIENTID-0046",
    providerId: "PROVIDERID-0046",
    study: `study $46`,
    modality: `modality-$46`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0047",
    patientId: "PATIENTID-0047",
    providerId: "PROVIDERID-0047",
    study: `study $47`,
    modality: `modality-$47`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0048",
    patientId: "PATIENTID-0048",
    providerId: "PROVIDERID-0048",
    study: `study $48`,
    modality: `modality-$48`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0049",
    patientId: "PATIENTID-0049",
    providerId: "PROVIDERID-0049",
    study: `study $49`,
    modality: `modality-$49`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0050",
    patientId: "PATIENTID-0050",
    providerId: "PROVIDERID-0050",
    study: `study $50`,
    modality: `modality-$50`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0051",
    patientId: "PATIENTID-0051",
    providerId: "PROVIDERID-0051",
    study: `study $51`,
    modality: `modality-$51`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0052",
    patientId: "PATIENTID-0052",
    providerId: "PROVIDERID-0052",
    study: `study $52`,
    modality: `modality-$52`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0053",
    patientId: "PATIENTID-0053",
    providerId: "PROVIDERID-0053",
    study: `study $53`,
    modality: `modality-$53`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0054",
    patientId: "PATIENTID-0054",
    providerId: "PROVIDERID-0054",
    study: `study $54`,
    modality: `modality-$54`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0055",
    patientId: "PATIENTID-0055",
    providerId: "PROVIDERID-0055",
    study: `study $55`,
    modality: `modality-$55`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0056",
    patientId: "PATIENTID-0056",
    providerId: "PROVIDERID-0056",
    study: `study $56`,
    modality: `modality-$56`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0057",
    patientId: "PATIENTID-0057",
    providerId: "PROVIDERID-0057",
    study: `study $57`,
    modality: `modality-$57`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0058",
    patientId: "PATIENTID-0058",
    providerId: "PROVIDERID-0058",
    study: `study $58`,
    modality: `modality-$58`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0059",
    patientId: "PATIENTID-0059",
    providerId: "PROVIDERID-0059",
    study: `study $59`,
    modality: `modality-$59`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    orderId: "ORDERID-0060",
    patientId: "PATIENTID-0060",
    providerId: "PROVIDERID-0060",
    study: `study $60`,
    modality: `modality-$60`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findRadiologyOrdersById(records, id) {
  return records.find(record => record.orderId === id) ?? null;
}
export function filterRadiologyOrders(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchRadiologyOrders(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortRadiologyOrders(records, field = "orderId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateRadiologyOrders(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeRadiologyOrders(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateRadiologyOrders(records, id, patch = {}) {
  return records.map(record => record.orderId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeRadiologyOrders(records, id) {
  return records.filter(record => record.orderId !== id);
}
export function upsertRadiologyOrders(records, record) {
  const existing = findRadiologyOrdersById(records, record.orderId);
  return existing ? updateRadiologyOrders(records, record.orderId, record) : [...records, normalizeRadiologyOrders(record)];
}
export function groupRadiologyOrdersBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countRadiologyOrdersBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupRadiologyOrdersBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapRadiologyOrdersToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.orderId, label: String(record[labelField] ?? record.orderId) }));
}
export function mergeRadiologyOrdersLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.orderId === record.orderId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditRadiologyOrdersChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateRadiologyOrdersCompleteness(record = {}) {
  const required = ["orderId", "patientId", "providerId", "study", "modality"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1RadiologyOrders(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "radiology_orders-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2RadiologyOrders(record = {}) {
  const score = [record.providerId, record.study].filter(Boolean).length;
  return { rule: "radiology_orders-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3RadiologyOrders(record = {}) {
  const score = [record.study, record.modality].filter(Boolean).length;
  return { rule: "radiology_orders-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4RadiologyOrders(record = {}) {
  const score = [record.modality, record.priority].filter(Boolean).length;
  return { rule: "radiology_orders-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5RadiologyOrders(record = {}) {
  const score = [record.priority, record.status].filter(Boolean).length;
  return { rule: "radiology_orders-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6RadiologyOrders(record = {}) {
  const score = [record.status, record.orderId].filter(Boolean).length;
  return { rule: "radiology_orders-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7RadiologyOrders(record = {}) {
  const score = [record.orderId, record.patientId].filter(Boolean).length;
  return { rule: "radiology_orders-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8RadiologyOrders(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "radiology_orders-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9RadiologyOrders(record = {}) {
  const score = [record.providerId, record.study].filter(Boolean).length;
  return { rule: "radiology_orders-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10RadiologyOrders(record = {}) {
  const score = [record.study, record.modality].filter(Boolean).length;
  return { rule: "radiology_orders-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11RadiologyOrders(record = {}) {
  const score = [record.modality, record.priority].filter(Boolean).length;
  return { rule: "radiology_orders-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12RadiologyOrders(record = {}) {
  const score = [record.priority, record.status].filter(Boolean).length;
  return { rule: "radiology_orders-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
