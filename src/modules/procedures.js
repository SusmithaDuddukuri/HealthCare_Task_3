/** Procedures domain service for VitaCare healthcare operations. */
export const ProceduresFields = ["procedureId", "patientId", "providerId", "name", "code", "performedAt", "status"];
export const ProceduresStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createProcedures(input = {}) {
  const now = new Date().toISOString();
  return {
    procedureId: input.procedureId ?? null,
    patientId: input.patientId ?? null,
    providerId: input.providerId ?? null,
    name: input.name ?? null,
    code: input.code ?? null,
    performedAt: input.performedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeProcedures(record = {}) {
  const normalized = createProcedures(record);
  if (typeof normalized.procedureId === "string") normalized.procedureId = normalized.procedureId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.code === "string") normalized.code = normalized.code.trim();
  if (typeof normalized.performedAt === "string") normalized.performedAt = normalized.performedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateProcedures(record = {}) {
  const errors = {};
  if (record.procedureId === null || record.procedureId === undefined || record.procedureId === "") errors.procedureId = "procedureId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.code === null || record.code === undefined || record.code === "") errors.code = "code is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleProceduresRecords = [
  {
    procedureId: "PROCEDUREID-0001",
    patientId: "PATIENTID-0001",
    providerId: "PROVIDERID-0001",
    name: `name $1`,
    code: `code-$1`,
    performedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0002",
    patientId: "PATIENTID-0002",
    providerId: "PROVIDERID-0002",
    name: `name $2`,
    code: `code-$2`,
    performedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0003",
    patientId: "PATIENTID-0003",
    providerId: "PROVIDERID-0003",
    name: `name $3`,
    code: `code-$3`,
    performedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0004",
    patientId: "PATIENTID-0004",
    providerId: "PROVIDERID-0004",
    name: `name $4`,
    code: `code-$4`,
    performedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0005",
    patientId: "PATIENTID-0005",
    providerId: "PROVIDERID-0005",
    name: `name $5`,
    code: `code-$5`,
    performedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0006",
    patientId: "PATIENTID-0006",
    providerId: "PROVIDERID-0006",
    name: `name $6`,
    code: `code-$6`,
    performedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0007",
    patientId: "PATIENTID-0007",
    providerId: "PROVIDERID-0007",
    name: `name $7`,
    code: `code-$7`,
    performedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0008",
    patientId: "PATIENTID-0008",
    providerId: "PROVIDERID-0008",
    name: `name $8`,
    code: `code-$8`,
    performedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0009",
    patientId: "PATIENTID-0009",
    providerId: "PROVIDERID-0009",
    name: `name $9`,
    code: `code-$9`,
    performedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0010",
    patientId: "PATIENTID-0010",
    providerId: "PROVIDERID-0010",
    name: `name $10`,
    code: `code-$10`,
    performedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0011",
    patientId: "PATIENTID-0011",
    providerId: "PROVIDERID-0011",
    name: `name $11`,
    code: `code-$11`,
    performedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0012",
    patientId: "PATIENTID-0012",
    providerId: "PROVIDERID-0012",
    name: `name $12`,
    code: `code-$12`,
    performedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0013",
    patientId: "PATIENTID-0013",
    providerId: "PROVIDERID-0013",
    name: `name $13`,
    code: `code-$13`,
    performedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0014",
    patientId: "PATIENTID-0014",
    providerId: "PROVIDERID-0014",
    name: `name $14`,
    code: `code-$14`,
    performedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0015",
    patientId: "PATIENTID-0015",
    providerId: "PROVIDERID-0015",
    name: `name $15`,
    code: `code-$15`,
    performedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0016",
    patientId: "PATIENTID-0016",
    providerId: "PROVIDERID-0016",
    name: `name $16`,
    code: `code-$16`,
    performedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0017",
    patientId: "PATIENTID-0017",
    providerId: "PROVIDERID-0017",
    name: `name $17`,
    code: `code-$17`,
    performedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0018",
    patientId: "PATIENTID-0018",
    providerId: "PROVIDERID-0018",
    name: `name $18`,
    code: `code-$18`,
    performedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0019",
    patientId: "PATIENTID-0019",
    providerId: "PROVIDERID-0019",
    name: `name $19`,
    code: `code-$19`,
    performedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0020",
    patientId: "PATIENTID-0020",
    providerId: "PROVIDERID-0020",
    name: `name $20`,
    code: `code-$20`,
    performedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0021",
    patientId: "PATIENTID-0021",
    providerId: "PROVIDERID-0021",
    name: `name $21`,
    code: `code-$21`,
    performedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0022",
    patientId: "PATIENTID-0022",
    providerId: "PROVIDERID-0022",
    name: `name $22`,
    code: `code-$22`,
    performedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0023",
    patientId: "PATIENTID-0023",
    providerId: "PROVIDERID-0023",
    name: `name $23`,
    code: `code-$23`,
    performedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0024",
    patientId: "PATIENTID-0024",
    providerId: "PROVIDERID-0024",
    name: `name $24`,
    code: `code-$24`,
    performedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0025",
    patientId: "PATIENTID-0025",
    providerId: "PROVIDERID-0025",
    name: `name $25`,
    code: `code-$25`,
    performedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0026",
    patientId: "PATIENTID-0026",
    providerId: "PROVIDERID-0026",
    name: `name $26`,
    code: `code-$26`,
    performedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0027",
    patientId: "PATIENTID-0027",
    providerId: "PROVIDERID-0027",
    name: `name $27`,
    code: `code-$27`,
    performedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0028",
    patientId: "PATIENTID-0028",
    providerId: "PROVIDERID-0028",
    name: `name $28`,
    code: `code-$28`,
    performedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0029",
    patientId: "PATIENTID-0029",
    providerId: "PROVIDERID-0029",
    name: `name $29`,
    code: `code-$29`,
    performedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0030",
    patientId: "PATIENTID-0030",
    providerId: "PROVIDERID-0030",
    name: `name $30`,
    code: `code-$30`,
    performedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0031",
    patientId: "PATIENTID-0031",
    providerId: "PROVIDERID-0031",
    name: `name $31`,
    code: `code-$31`,
    performedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0032",
    patientId: "PATIENTID-0032",
    providerId: "PROVIDERID-0032",
    name: `name $32`,
    code: `code-$32`,
    performedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0033",
    patientId: "PATIENTID-0033",
    providerId: "PROVIDERID-0033",
    name: `name $33`,
    code: `code-$33`,
    performedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0034",
    patientId: "PATIENTID-0034",
    providerId: "PROVIDERID-0034",
    name: `name $34`,
    code: `code-$34`,
    performedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0035",
    patientId: "PATIENTID-0035",
    providerId: "PROVIDERID-0035",
    name: `name $35`,
    code: `code-$35`,
    performedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0036",
    patientId: "PATIENTID-0036",
    providerId: "PROVIDERID-0036",
    name: `name $36`,
    code: `code-$36`,
    performedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0037",
    patientId: "PATIENTID-0037",
    providerId: "PROVIDERID-0037",
    name: `name $37`,
    code: `code-$37`,
    performedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0038",
    patientId: "PATIENTID-0038",
    providerId: "PROVIDERID-0038",
    name: `name $38`,
    code: `code-$38`,
    performedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0039",
    patientId: "PATIENTID-0039",
    providerId: "PROVIDERID-0039",
    name: `name $39`,
    code: `code-$39`,
    performedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0040",
    patientId: "PATIENTID-0040",
    providerId: "PROVIDERID-0040",
    name: `name $40`,
    code: `code-$40`,
    performedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0041",
    patientId: "PATIENTID-0041",
    providerId: "PROVIDERID-0041",
    name: `name $41`,
    code: `code-$41`,
    performedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0042",
    patientId: "PATIENTID-0042",
    providerId: "PROVIDERID-0042",
    name: `name $42`,
    code: `code-$42`,
    performedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0043",
    patientId: "PATIENTID-0043",
    providerId: "PROVIDERID-0043",
    name: `name $43`,
    code: `code-$43`,
    performedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0044",
    patientId: "PATIENTID-0044",
    providerId: "PROVIDERID-0044",
    name: `name $44`,
    code: `code-$44`,
    performedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0045",
    patientId: "PATIENTID-0045",
    providerId: "PROVIDERID-0045",
    name: `name $45`,
    code: `code-$45`,
    performedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0046",
    patientId: "PATIENTID-0046",
    providerId: "PROVIDERID-0046",
    name: `name $46`,
    code: `code-$46`,
    performedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0047",
    patientId: "PATIENTID-0047",
    providerId: "PROVIDERID-0047",
    name: `name $47`,
    code: `code-$47`,
    performedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0048",
    patientId: "PATIENTID-0048",
    providerId: "PROVIDERID-0048",
    name: `name $48`,
    code: `code-$48`,
    performedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0049",
    patientId: "PATIENTID-0049",
    providerId: "PROVIDERID-0049",
    name: `name $49`,
    code: `code-$49`,
    performedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0050",
    patientId: "PATIENTID-0050",
    providerId: "PROVIDERID-0050",
    name: `name $50`,
    code: `code-$50`,
    performedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0051",
    patientId: "PATIENTID-0051",
    providerId: "PROVIDERID-0051",
    name: `name $51`,
    code: `code-$51`,
    performedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0052",
    patientId: "PATIENTID-0052",
    providerId: "PROVIDERID-0052",
    name: `name $52`,
    code: `code-$52`,
    performedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0053",
    patientId: "PATIENTID-0053",
    providerId: "PROVIDERID-0053",
    name: `name $53`,
    code: `code-$53`,
    performedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0054",
    patientId: "PATIENTID-0054",
    providerId: "PROVIDERID-0054",
    name: `name $54`,
    code: `code-$54`,
    performedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0055",
    patientId: "PATIENTID-0055",
    providerId: "PROVIDERID-0055",
    name: `name $55`,
    code: `code-$55`,
    performedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0056",
    patientId: "PATIENTID-0056",
    providerId: "PROVIDERID-0056",
    name: `name $56`,
    code: `code-$56`,
    performedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0057",
    patientId: "PATIENTID-0057",
    providerId: "PROVIDERID-0057",
    name: `name $57`,
    code: `code-$57`,
    performedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0058",
    patientId: "PATIENTID-0058",
    providerId: "PROVIDERID-0058",
    name: `name $58`,
    code: `code-$58`,
    performedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0059",
    patientId: "PATIENTID-0059",
    providerId: "PROVIDERID-0059",
    name: `name $59`,
    code: `code-$59`,
    performedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    procedureId: "PROCEDUREID-0060",
    patientId: "PATIENTID-0060",
    providerId: "PROVIDERID-0060",
    name: `name $60`,
    code: `code-$60`,
    performedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findProceduresById(records, id) {
  return records.find(record => record.procedureId === id) ?? null;
}
export function filterProcedures(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchProcedures(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortProcedures(records, field = "procedureId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateProcedures(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeProcedures(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateProcedures(records, id, patch = {}) {
  return records.map(record => record.procedureId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeProcedures(records, id) {
  return records.filter(record => record.procedureId !== id);
}
export function upsertProcedures(records, record) {
  const existing = findProceduresById(records, record.procedureId);
  return existing ? updateProcedures(records, record.procedureId, record) : [...records, normalizeProcedures(record)];
}
export function groupProceduresBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countProceduresBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupProceduresBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapProceduresToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.procedureId, label: String(record[labelField] ?? record.procedureId) }));
}
export function mergeProceduresLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.procedureId === record.procedureId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditProceduresChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateProceduresCompleteness(record = {}) {
  const required = ["procedureId", "patientId", "providerId", "name", "code"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Procedures(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "procedures-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Procedures(record = {}) {
  const score = [record.providerId, record.name].filter(Boolean).length;
  return { rule: "procedures-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Procedures(record = {}) {
  const score = [record.name, record.code].filter(Boolean).length;
  return { rule: "procedures-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Procedures(record = {}) {
  const score = [record.code, record.performedAt].filter(Boolean).length;
  return { rule: "procedures-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Procedures(record = {}) {
  const score = [record.performedAt, record.status].filter(Boolean).length;
  return { rule: "procedures-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Procedures(record = {}) {
  const score = [record.status, record.procedureId].filter(Boolean).length;
  return { rule: "procedures-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Procedures(record = {}) {
  const score = [record.procedureId, record.patientId].filter(Boolean).length;
  return { rule: "procedures-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Procedures(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "procedures-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Procedures(record = {}) {
  const score = [record.providerId, record.name].filter(Boolean).length;
  return { rule: "procedures-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Procedures(record = {}) {
  const score = [record.name, record.code].filter(Boolean).length;
  return { rule: "procedures-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Procedures(record = {}) {
  const score = [record.code, record.performedAt].filter(Boolean).length;
  return { rule: "procedures-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Procedures(record = {}) {
  const score = [record.performedAt, record.status].filter(Boolean).length;
  return { rule: "procedures-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
