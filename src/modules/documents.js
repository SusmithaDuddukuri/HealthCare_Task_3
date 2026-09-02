/** Documents domain service for VitaCare healthcare operations. */
export const DocumentsFields = ["documentId", "patientId", "type", "name", "storageKey", "uploadedAt", "status"];
export const DocumentsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createDocuments(input = {}) {
  const now = new Date().toISOString();
  return {
    documentId: input.documentId ?? null,
    patientId: input.patientId ?? null,
    type: input.type ?? null,
    name: input.name ?? null,
    storageKey: input.storageKey ?? null,
    uploadedAt: input.uploadedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeDocuments(record = {}) {
  const normalized = createDocuments(record);
  if (typeof normalized.documentId === "string") normalized.documentId = normalized.documentId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.type === "string") normalized.type = normalized.type.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.storageKey === "string") normalized.storageKey = normalized.storageKey.trim();
  if (typeof normalized.uploadedAt === "string") normalized.uploadedAt = normalized.uploadedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateDocuments(record = {}) {
  const errors = {};
  if (record.documentId === null || record.documentId === undefined || record.documentId === "") errors.documentId = "documentId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.type === null || record.type === undefined || record.type === "") errors.type = "type is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.storageKey === null || record.storageKey === undefined || record.storageKey === "") errors.storageKey = "storageKey is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleDocumentsRecords = [
  {
    documentId: "DOCUMENTID-0001",
    patientId: "PATIENTID-0001",
    type: `type $1`,
    name: `name $1`,
    storageKey: `storageKey-$1`,
    uploadedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0002",
    patientId: "PATIENTID-0002",
    type: `type $2`,
    name: `name $2`,
    storageKey: `storageKey-$2`,
    uploadedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0003",
    patientId: "PATIENTID-0003",
    type: `type $3`,
    name: `name $3`,
    storageKey: `storageKey-$3`,
    uploadedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0004",
    patientId: "PATIENTID-0004",
    type: `type $4`,
    name: `name $4`,
    storageKey: `storageKey-$4`,
    uploadedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0005",
    patientId: "PATIENTID-0005",
    type: `type $5`,
    name: `name $5`,
    storageKey: `storageKey-$5`,
    uploadedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0006",
    patientId: "PATIENTID-0006",
    type: `type $6`,
    name: `name $6`,
    storageKey: `storageKey-$6`,
    uploadedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0007",
    patientId: "PATIENTID-0007",
    type: `type $7`,
    name: `name $7`,
    storageKey: `storageKey-$7`,
    uploadedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0008",
    patientId: "PATIENTID-0008",
    type: `type $8`,
    name: `name $8`,
    storageKey: `storageKey-$8`,
    uploadedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0009",
    patientId: "PATIENTID-0009",
    type: `type $9`,
    name: `name $9`,
    storageKey: `storageKey-$9`,
    uploadedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0010",
    patientId: "PATIENTID-0010",
    type: `type $10`,
    name: `name $10`,
    storageKey: `storageKey-$10`,
    uploadedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0011",
    patientId: "PATIENTID-0011",
    type: `type $11`,
    name: `name $11`,
    storageKey: `storageKey-$11`,
    uploadedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0012",
    patientId: "PATIENTID-0012",
    type: `type $12`,
    name: `name $12`,
    storageKey: `storageKey-$12`,
    uploadedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0013",
    patientId: "PATIENTID-0013",
    type: `type $13`,
    name: `name $13`,
    storageKey: `storageKey-$13`,
    uploadedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0014",
    patientId: "PATIENTID-0014",
    type: `type $14`,
    name: `name $14`,
    storageKey: `storageKey-$14`,
    uploadedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0015",
    patientId: "PATIENTID-0015",
    type: `type $15`,
    name: `name $15`,
    storageKey: `storageKey-$15`,
    uploadedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0016",
    patientId: "PATIENTID-0016",
    type: `type $16`,
    name: `name $16`,
    storageKey: `storageKey-$16`,
    uploadedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0017",
    patientId: "PATIENTID-0017",
    type: `type $17`,
    name: `name $17`,
    storageKey: `storageKey-$17`,
    uploadedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0018",
    patientId: "PATIENTID-0018",
    type: `type $18`,
    name: `name $18`,
    storageKey: `storageKey-$18`,
    uploadedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0019",
    patientId: "PATIENTID-0019",
    type: `type $19`,
    name: `name $19`,
    storageKey: `storageKey-$19`,
    uploadedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0020",
    patientId: "PATIENTID-0020",
    type: `type $20`,
    name: `name $20`,
    storageKey: `storageKey-$20`,
    uploadedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0021",
    patientId: "PATIENTID-0021",
    type: `type $21`,
    name: `name $21`,
    storageKey: `storageKey-$21`,
    uploadedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0022",
    patientId: "PATIENTID-0022",
    type: `type $22`,
    name: `name $22`,
    storageKey: `storageKey-$22`,
    uploadedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0023",
    patientId: "PATIENTID-0023",
    type: `type $23`,
    name: `name $23`,
    storageKey: `storageKey-$23`,
    uploadedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0024",
    patientId: "PATIENTID-0024",
    type: `type $24`,
    name: `name $24`,
    storageKey: `storageKey-$24`,
    uploadedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0025",
    patientId: "PATIENTID-0025",
    type: `type $25`,
    name: `name $25`,
    storageKey: `storageKey-$25`,
    uploadedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0026",
    patientId: "PATIENTID-0026",
    type: `type $26`,
    name: `name $26`,
    storageKey: `storageKey-$26`,
    uploadedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0027",
    patientId: "PATIENTID-0027",
    type: `type $27`,
    name: `name $27`,
    storageKey: `storageKey-$27`,
    uploadedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0028",
    patientId: "PATIENTID-0028",
    type: `type $28`,
    name: `name $28`,
    storageKey: `storageKey-$28`,
    uploadedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0029",
    patientId: "PATIENTID-0029",
    type: `type $29`,
    name: `name $29`,
    storageKey: `storageKey-$29`,
    uploadedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0030",
    patientId: "PATIENTID-0030",
    type: `type $30`,
    name: `name $30`,
    storageKey: `storageKey-$30`,
    uploadedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0031",
    patientId: "PATIENTID-0031",
    type: `type $31`,
    name: `name $31`,
    storageKey: `storageKey-$31`,
    uploadedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0032",
    patientId: "PATIENTID-0032",
    type: `type $32`,
    name: `name $32`,
    storageKey: `storageKey-$32`,
    uploadedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0033",
    patientId: "PATIENTID-0033",
    type: `type $33`,
    name: `name $33`,
    storageKey: `storageKey-$33`,
    uploadedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0034",
    patientId: "PATIENTID-0034",
    type: `type $34`,
    name: `name $34`,
    storageKey: `storageKey-$34`,
    uploadedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0035",
    patientId: "PATIENTID-0035",
    type: `type $35`,
    name: `name $35`,
    storageKey: `storageKey-$35`,
    uploadedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0036",
    patientId: "PATIENTID-0036",
    type: `type $36`,
    name: `name $36`,
    storageKey: `storageKey-$36`,
    uploadedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0037",
    patientId: "PATIENTID-0037",
    type: `type $37`,
    name: `name $37`,
    storageKey: `storageKey-$37`,
    uploadedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0038",
    patientId: "PATIENTID-0038",
    type: `type $38`,
    name: `name $38`,
    storageKey: `storageKey-$38`,
    uploadedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0039",
    patientId: "PATIENTID-0039",
    type: `type $39`,
    name: `name $39`,
    storageKey: `storageKey-$39`,
    uploadedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0040",
    patientId: "PATIENTID-0040",
    type: `type $40`,
    name: `name $40`,
    storageKey: `storageKey-$40`,
    uploadedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0041",
    patientId: "PATIENTID-0041",
    type: `type $41`,
    name: `name $41`,
    storageKey: `storageKey-$41`,
    uploadedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0042",
    patientId: "PATIENTID-0042",
    type: `type $42`,
    name: `name $42`,
    storageKey: `storageKey-$42`,
    uploadedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0043",
    patientId: "PATIENTID-0043",
    type: `type $43`,
    name: `name $43`,
    storageKey: `storageKey-$43`,
    uploadedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0044",
    patientId: "PATIENTID-0044",
    type: `type $44`,
    name: `name $44`,
    storageKey: `storageKey-$44`,
    uploadedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0045",
    patientId: "PATIENTID-0045",
    type: `type $45`,
    name: `name $45`,
    storageKey: `storageKey-$45`,
    uploadedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0046",
    patientId: "PATIENTID-0046",
    type: `type $46`,
    name: `name $46`,
    storageKey: `storageKey-$46`,
    uploadedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0047",
    patientId: "PATIENTID-0047",
    type: `type $47`,
    name: `name $47`,
    storageKey: `storageKey-$47`,
    uploadedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0048",
    patientId: "PATIENTID-0048",
    type: `type $48`,
    name: `name $48`,
    storageKey: `storageKey-$48`,
    uploadedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0049",
    patientId: "PATIENTID-0049",
    type: `type $49`,
    name: `name $49`,
    storageKey: `storageKey-$49`,
    uploadedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0050",
    patientId: "PATIENTID-0050",
    type: `type $50`,
    name: `name $50`,
    storageKey: `storageKey-$50`,
    uploadedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0051",
    patientId: "PATIENTID-0051",
    type: `type $51`,
    name: `name $51`,
    storageKey: `storageKey-$51`,
    uploadedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0052",
    patientId: "PATIENTID-0052",
    type: `type $52`,
    name: `name $52`,
    storageKey: `storageKey-$52`,
    uploadedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0053",
    patientId: "PATIENTID-0053",
    type: `type $53`,
    name: `name $53`,
    storageKey: `storageKey-$53`,
    uploadedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0054",
    patientId: "PATIENTID-0054",
    type: `type $54`,
    name: `name $54`,
    storageKey: `storageKey-$54`,
    uploadedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0055",
    patientId: "PATIENTID-0055",
    type: `type $55`,
    name: `name $55`,
    storageKey: `storageKey-$55`,
    uploadedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0056",
    patientId: "PATIENTID-0056",
    type: `type $56`,
    name: `name $56`,
    storageKey: `storageKey-$56`,
    uploadedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0057",
    patientId: "PATIENTID-0057",
    type: `type $57`,
    name: `name $57`,
    storageKey: `storageKey-$57`,
    uploadedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0058",
    patientId: "PATIENTID-0058",
    type: `type $58`,
    name: `name $58`,
    storageKey: `storageKey-$58`,
    uploadedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0059",
    patientId: "PATIENTID-0059",
    type: `type $59`,
    name: `name $59`,
    storageKey: `storageKey-$59`,
    uploadedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    documentId: "DOCUMENTID-0060",
    patientId: "PATIENTID-0060",
    type: `type $60`,
    name: `name $60`,
    storageKey: `storageKey-$60`,
    uploadedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findDocumentsById(records, id) {
  return records.find(record => record.documentId === id) ?? null;
}
export function filterDocuments(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchDocuments(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortDocuments(records, field = "documentId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateDocuments(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeDocuments(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateDocuments(records, id, patch = {}) {
  return records.map(record => record.documentId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeDocuments(records, id) {
  return records.filter(record => record.documentId !== id);
}
export function upsertDocuments(records, record) {
  const existing = findDocumentsById(records, record.documentId);
  return existing ? updateDocuments(records, record.documentId, record) : [...records, normalizeDocuments(record)];
}
export function groupDocumentsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countDocumentsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupDocumentsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapDocumentsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.documentId, label: String(record[labelField] ?? record.documentId) }));
}
export function mergeDocumentsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.documentId === record.documentId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditDocumentsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateDocumentsCompleteness(record = {}) {
  const required = ["documentId", "patientId", "type", "name", "storageKey"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Documents(record = {}) {
  const score = [record.patientId, record.type].filter(Boolean).length;
  return { rule: "documents-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Documents(record = {}) {
  const score = [record.type, record.name].filter(Boolean).length;
  return { rule: "documents-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Documents(record = {}) {
  const score = [record.name, record.storageKey].filter(Boolean).length;
  return { rule: "documents-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Documents(record = {}) {
  const score = [record.storageKey, record.uploadedAt].filter(Boolean).length;
  return { rule: "documents-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Documents(record = {}) {
  const score = [record.uploadedAt, record.status].filter(Boolean).length;
  return { rule: "documents-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Documents(record = {}) {
  const score = [record.status, record.documentId].filter(Boolean).length;
  return { rule: "documents-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Documents(record = {}) {
  const score = [record.documentId, record.patientId].filter(Boolean).length;
  return { rule: "documents-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Documents(record = {}) {
  const score = [record.patientId, record.type].filter(Boolean).length;
  return { rule: "documents-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Documents(record = {}) {
  const score = [record.type, record.name].filter(Boolean).length;
  return { rule: "documents-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Documents(record = {}) {
  const score = [record.name, record.storageKey].filter(Boolean).length;
  return { rule: "documents-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Documents(record = {}) {
  const score = [record.storageKey, record.uploadedAt].filter(Boolean).length;
  return { rule: "documents-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Documents(record = {}) {
  const score = [record.uploadedAt, record.status].filter(Boolean).length;
  return { rule: "documents-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
