/** Consents domain service for VitaCare healthcare operations. */
export const ConsentsFields = ["consentId", "patientId", "type", "version", "grantedAt", "expiresAt", "status"];
export const ConsentsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createConsents(input = {}) {
  const now = new Date().toISOString();
  return {
    consentId: input.consentId ?? null,
    patientId: input.patientId ?? null,
    type: input.type ?? null,
    version: input.version ?? null,
    grantedAt: input.grantedAt ?? null,
    expiresAt: input.expiresAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeConsents(record = {}) {
  const normalized = createConsents(record);
  if (typeof normalized.consentId === "string") normalized.consentId = normalized.consentId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.type === "string") normalized.type = normalized.type.trim();
  if (typeof normalized.version === "string") normalized.version = normalized.version.trim();
  if (typeof normalized.grantedAt === "string") normalized.grantedAt = normalized.grantedAt.trim();
  if (typeof normalized.expiresAt === "string") normalized.expiresAt = normalized.expiresAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateConsents(record = {}) {
  const errors = {};
  if (record.consentId === null || record.consentId === undefined || record.consentId === "") errors.consentId = "consentId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.type === null || record.type === undefined || record.type === "") errors.type = "type is required";
  if (record.version === null || record.version === undefined || record.version === "") errors.version = "version is required";
  if (record.grantedAt === null || record.grantedAt === undefined || record.grantedAt === "") errors.grantedAt = "grantedAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleConsentsRecords = [
  {
    consentId: "CONSENTID-0001",
    patientId: "PATIENTID-0001",
    type: `type $1`,
    version: `version-$1`,
    grantedAt: "2026-09-02",
    expiresAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0002",
    patientId: "PATIENTID-0002",
    type: `type $2`,
    version: `version-$2`,
    grantedAt: "2026-09-03",
    expiresAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0003",
    patientId: "PATIENTID-0003",
    type: `type $3`,
    version: `version-$3`,
    grantedAt: "2026-09-04",
    expiresAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0004",
    patientId: "PATIENTID-0004",
    type: `type $4`,
    version: `version-$4`,
    grantedAt: "2026-09-05",
    expiresAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0005",
    patientId: "PATIENTID-0005",
    type: `type $5`,
    version: `version-$5`,
    grantedAt: "2026-09-06",
    expiresAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0006",
    patientId: "PATIENTID-0006",
    type: `type $6`,
    version: `version-$6`,
    grantedAt: "2026-09-07",
    expiresAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0007",
    patientId: "PATIENTID-0007",
    type: `type $7`,
    version: `version-$7`,
    grantedAt: "2026-09-08",
    expiresAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0008",
    patientId: "PATIENTID-0008",
    type: `type $8`,
    version: `version-$8`,
    grantedAt: "2026-09-09",
    expiresAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0009",
    patientId: "PATIENTID-0009",
    type: `type $9`,
    version: `version-$9`,
    grantedAt: "2026-09-10",
    expiresAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0010",
    patientId: "PATIENTID-0010",
    type: `type $10`,
    version: `version-$10`,
    grantedAt: "2026-09-11",
    expiresAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0011",
    patientId: "PATIENTID-0011",
    type: `type $11`,
    version: `version-$11`,
    grantedAt: "2026-09-12",
    expiresAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0012",
    patientId: "PATIENTID-0012",
    type: `type $12`,
    version: `version-$12`,
    grantedAt: "2026-09-13",
    expiresAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0013",
    patientId: "PATIENTID-0013",
    type: `type $13`,
    version: `version-$13`,
    grantedAt: "2026-09-14",
    expiresAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0014",
    patientId: "PATIENTID-0014",
    type: `type $14`,
    version: `version-$14`,
    grantedAt: "2026-09-15",
    expiresAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0015",
    patientId: "PATIENTID-0015",
    type: `type $15`,
    version: `version-$15`,
    grantedAt: "2026-09-16",
    expiresAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0016",
    patientId: "PATIENTID-0016",
    type: `type $16`,
    version: `version-$16`,
    grantedAt: "2026-09-17",
    expiresAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0017",
    patientId: "PATIENTID-0017",
    type: `type $17`,
    version: `version-$17`,
    grantedAt: "2026-09-18",
    expiresAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0018",
    patientId: "PATIENTID-0018",
    type: `type $18`,
    version: `version-$18`,
    grantedAt: "2026-09-19",
    expiresAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0019",
    patientId: "PATIENTID-0019",
    type: `type $19`,
    version: `version-$19`,
    grantedAt: "2026-09-20",
    expiresAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0020",
    patientId: "PATIENTID-0020",
    type: `type $20`,
    version: `version-$20`,
    grantedAt: "2026-09-21",
    expiresAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0021",
    patientId: "PATIENTID-0021",
    type: `type $21`,
    version: `version-$21`,
    grantedAt: "2026-09-22",
    expiresAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0022",
    patientId: "PATIENTID-0022",
    type: `type $22`,
    version: `version-$22`,
    grantedAt: "2026-09-23",
    expiresAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0023",
    patientId: "PATIENTID-0023",
    type: `type $23`,
    version: `version-$23`,
    grantedAt: "2026-09-24",
    expiresAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0024",
    patientId: "PATIENTID-0024",
    type: `type $24`,
    version: `version-$24`,
    grantedAt: "2026-09-25",
    expiresAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0025",
    patientId: "PATIENTID-0025",
    type: `type $25`,
    version: `version-$25`,
    grantedAt: "2026-09-26",
    expiresAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0026",
    patientId: "PATIENTID-0026",
    type: `type $26`,
    version: `version-$26`,
    grantedAt: "2026-09-27",
    expiresAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0027",
    patientId: "PATIENTID-0027",
    type: `type $27`,
    version: `version-$27`,
    grantedAt: "2026-09-28",
    expiresAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0028",
    patientId: "PATIENTID-0028",
    type: `type $28`,
    version: `version-$28`,
    grantedAt: "2026-09-01",
    expiresAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0029",
    patientId: "PATIENTID-0029",
    type: `type $29`,
    version: `version-$29`,
    grantedAt: "2026-09-02",
    expiresAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0030",
    patientId: "PATIENTID-0030",
    type: `type $30`,
    version: `version-$30`,
    grantedAt: "2026-09-03",
    expiresAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0031",
    patientId: "PATIENTID-0031",
    type: `type $31`,
    version: `version-$31`,
    grantedAt: "2026-09-04",
    expiresAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0032",
    patientId: "PATIENTID-0032",
    type: `type $32`,
    version: `version-$32`,
    grantedAt: "2026-09-05",
    expiresAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0033",
    patientId: "PATIENTID-0033",
    type: `type $33`,
    version: `version-$33`,
    grantedAt: "2026-09-06",
    expiresAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0034",
    patientId: "PATIENTID-0034",
    type: `type $34`,
    version: `version-$34`,
    grantedAt: "2026-09-07",
    expiresAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0035",
    patientId: "PATIENTID-0035",
    type: `type $35`,
    version: `version-$35`,
    grantedAt: "2026-09-08",
    expiresAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0036",
    patientId: "PATIENTID-0036",
    type: `type $36`,
    version: `version-$36`,
    grantedAt: "2026-09-09",
    expiresAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0037",
    patientId: "PATIENTID-0037",
    type: `type $37`,
    version: `version-$37`,
    grantedAt: "2026-09-10",
    expiresAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0038",
    patientId: "PATIENTID-0038",
    type: `type $38`,
    version: `version-$38`,
    grantedAt: "2026-09-11",
    expiresAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0039",
    patientId: "PATIENTID-0039",
    type: `type $39`,
    version: `version-$39`,
    grantedAt: "2026-09-12",
    expiresAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0040",
    patientId: "PATIENTID-0040",
    type: `type $40`,
    version: `version-$40`,
    grantedAt: "2026-09-13",
    expiresAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0041",
    patientId: "PATIENTID-0041",
    type: `type $41`,
    version: `version-$41`,
    grantedAt: "2026-09-14",
    expiresAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0042",
    patientId: "PATIENTID-0042",
    type: `type $42`,
    version: `version-$42`,
    grantedAt: "2026-09-15",
    expiresAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0043",
    patientId: "PATIENTID-0043",
    type: `type $43`,
    version: `version-$43`,
    grantedAt: "2026-09-16",
    expiresAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0044",
    patientId: "PATIENTID-0044",
    type: `type $44`,
    version: `version-$44`,
    grantedAt: "2026-09-17",
    expiresAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0045",
    patientId: "PATIENTID-0045",
    type: `type $45`,
    version: `version-$45`,
    grantedAt: "2026-09-18",
    expiresAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0046",
    patientId: "PATIENTID-0046",
    type: `type $46`,
    version: `version-$46`,
    grantedAt: "2026-09-19",
    expiresAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0047",
    patientId: "PATIENTID-0047",
    type: `type $47`,
    version: `version-$47`,
    grantedAt: "2026-09-20",
    expiresAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0048",
    patientId: "PATIENTID-0048",
    type: `type $48`,
    version: `version-$48`,
    grantedAt: "2026-09-21",
    expiresAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0049",
    patientId: "PATIENTID-0049",
    type: `type $49`,
    version: `version-$49`,
    grantedAt: "2026-09-22",
    expiresAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0050",
    patientId: "PATIENTID-0050",
    type: `type $50`,
    version: `version-$50`,
    grantedAt: "2026-09-23",
    expiresAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0051",
    patientId: "PATIENTID-0051",
    type: `type $51`,
    version: `version-$51`,
    grantedAt: "2026-09-24",
    expiresAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0052",
    patientId: "PATIENTID-0052",
    type: `type $52`,
    version: `version-$52`,
    grantedAt: "2026-09-25",
    expiresAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0053",
    patientId: "PATIENTID-0053",
    type: `type $53`,
    version: `version-$53`,
    grantedAt: "2026-09-26",
    expiresAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0054",
    patientId: "PATIENTID-0054",
    type: `type $54`,
    version: `version-$54`,
    grantedAt: "2026-09-27",
    expiresAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0055",
    patientId: "PATIENTID-0055",
    type: `type $55`,
    version: `version-$55`,
    grantedAt: "2026-09-28",
    expiresAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0056",
    patientId: "PATIENTID-0056",
    type: `type $56`,
    version: `version-$56`,
    grantedAt: "2026-09-01",
    expiresAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0057",
    patientId: "PATIENTID-0057",
    type: `type $57`,
    version: `version-$57`,
    grantedAt: "2026-09-02",
    expiresAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0058",
    patientId: "PATIENTID-0058",
    type: `type $58`,
    version: `version-$58`,
    grantedAt: "2026-09-03",
    expiresAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0059",
    patientId: "PATIENTID-0059",
    type: `type $59`,
    version: `version-$59`,
    grantedAt: "2026-09-04",
    expiresAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    consentId: "CONSENTID-0060",
    patientId: "PATIENTID-0060",
    type: `type $60`,
    version: `version-$60`,
    grantedAt: "2026-09-05",
    expiresAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findConsentsById(records, id) {
  return records.find(record => record.consentId === id) ?? null;
}
export function filterConsents(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchConsents(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortConsents(records, field = "consentId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateConsents(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeConsents(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateConsents(records, id, patch = {}) {
  return records.map(record => record.consentId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeConsents(records, id) {
  return records.filter(record => record.consentId !== id);
}
export function upsertConsents(records, record) {
  const existing = findConsentsById(records, record.consentId);
  return existing ? updateConsents(records, record.consentId, record) : [...records, normalizeConsents(record)];
}
export function groupConsentsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countConsentsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupConsentsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapConsentsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.consentId, label: String(record[labelField] ?? record.consentId) }));
}
export function mergeConsentsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.consentId === record.consentId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditConsentsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateConsentsCompleteness(record = {}) {
  const required = ["consentId", "patientId", "type", "version", "grantedAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Consents(record = {}) {
  const score = [record.patientId, record.type].filter(Boolean).length;
  return { rule: "consents-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Consents(record = {}) {
  const score = [record.type, record.version].filter(Boolean).length;
  return { rule: "consents-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Consents(record = {}) {
  const score = [record.version, record.grantedAt].filter(Boolean).length;
  return { rule: "consents-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Consents(record = {}) {
  const score = [record.grantedAt, record.expiresAt].filter(Boolean).length;
  return { rule: "consents-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Consents(record = {}) {
  const score = [record.expiresAt, record.status].filter(Boolean).length;
  return { rule: "consents-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Consents(record = {}) {
  const score = [record.status, record.consentId].filter(Boolean).length;
  return { rule: "consents-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Consents(record = {}) {
  const score = [record.consentId, record.patientId].filter(Boolean).length;
  return { rule: "consents-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Consents(record = {}) {
  const score = [record.patientId, record.type].filter(Boolean).length;
  return { rule: "consents-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Consents(record = {}) {
  const score = [record.type, record.version].filter(Boolean).length;
  return { rule: "consents-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Consents(record = {}) {
  const score = [record.version, record.grantedAt].filter(Boolean).length;
  return { rule: "consents-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Consents(record = {}) {
  const score = [record.grantedAt, record.expiresAt].filter(Boolean).length;
  return { rule: "consents-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Consents(record = {}) {
  const score = [record.expiresAt, record.status].filter(Boolean).length;
  return { rule: "consents-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
