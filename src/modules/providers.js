/** Providers domain service for VitaCare healthcare operations. */
export const ProvidersFields = ["providerId", "name", "specialty", "department", "licenseNumber", "status", "experienceYears"];
export const ProvidersStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createProviders(input = {}) {
  const now = new Date().toISOString();
  return {
    providerId: input.providerId ?? null,
    name: input.name ?? null,
    specialty: input.specialty ?? null,
    department: input.department ?? null,
    licenseNumber: input.licenseNumber ?? null,
    status: input.status ?? null,
    experienceYears: input.experienceYears ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeProviders(record = {}) {
  const normalized = createProviders(record);
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.specialty === "string") normalized.specialty = normalized.specialty.trim();
  if (typeof normalized.department === "string") normalized.department = normalized.department.trim();
  if (typeof normalized.licenseNumber === "string") normalized.licenseNumber = normalized.licenseNumber.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  if (typeof normalized.experienceYears === "string") normalized.experienceYears = normalized.experienceYears.trim();
  return normalized;
}
export function validateProviders(record = {}) {
  const errors = {};
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.specialty === null || record.specialty === undefined || record.specialty === "") errors.specialty = "specialty is required";
  if (record.department === null || record.department === undefined || record.department === "") errors.department = "department is required";
  if (record.licenseNumber === null || record.licenseNumber === undefined || record.licenseNumber === "") errors.licenseNumber = "licenseNumber is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleProvidersRecords = [
  {
    providerId: "PROVIDERID-0001",
    name: `name $1`,
    specialty: `specialty $1`,
    department: `department $1`,
    licenseNumber: `licenseNumber-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$1`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0002",
    name: `name $2`,
    specialty: `specialty $2`,
    department: `department $2`,
    licenseNumber: `licenseNumber-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$2`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0003",
    name: `name $3`,
    specialty: `specialty $3`,
    department: `department $3`,
    licenseNumber: `licenseNumber-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$3`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0004",
    name: `name $4`,
    specialty: `specialty $4`,
    department: `department $4`,
    licenseNumber: `licenseNumber-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$4`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0005",
    name: `name $5`,
    specialty: `specialty $5`,
    department: `department $5`,
    licenseNumber: `licenseNumber-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$5`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0006",
    name: `name $6`,
    specialty: `specialty $6`,
    department: `department $6`,
    licenseNumber: `licenseNumber-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$6`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0007",
    name: `name $7`,
    specialty: `specialty $7`,
    department: `department $7`,
    licenseNumber: `licenseNumber-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$7`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0008",
    name: `name $8`,
    specialty: `specialty $8`,
    department: `department $8`,
    licenseNumber: `licenseNumber-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$8`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0009",
    name: `name $9`,
    specialty: `specialty $9`,
    department: `department $9`,
    licenseNumber: `licenseNumber-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$9`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0010",
    name: `name $10`,
    specialty: `specialty $10`,
    department: `department $10`,
    licenseNumber: `licenseNumber-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$10`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0011",
    name: `name $11`,
    specialty: `specialty $11`,
    department: `department $11`,
    licenseNumber: `licenseNumber-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$11`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0012",
    name: `name $12`,
    specialty: `specialty $12`,
    department: `department $12`,
    licenseNumber: `licenseNumber-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$12`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0013",
    name: `name $13`,
    specialty: `specialty $13`,
    department: `department $13`,
    licenseNumber: `licenseNumber-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$13`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0014",
    name: `name $14`,
    specialty: `specialty $14`,
    department: `department $14`,
    licenseNumber: `licenseNumber-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$14`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0015",
    name: `name $15`,
    specialty: `specialty $15`,
    department: `department $15`,
    licenseNumber: `licenseNumber-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$15`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0016",
    name: `name $16`,
    specialty: `specialty $16`,
    department: `department $16`,
    licenseNumber: `licenseNumber-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$16`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0017",
    name: `name $17`,
    specialty: `specialty $17`,
    department: `department $17`,
    licenseNumber: `licenseNumber-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$17`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0018",
    name: `name $18`,
    specialty: `specialty $18`,
    department: `department $18`,
    licenseNumber: `licenseNumber-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$18`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0019",
    name: `name $19`,
    specialty: `specialty $19`,
    department: `department $19`,
    licenseNumber: `licenseNumber-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$19`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0020",
    name: `name $20`,
    specialty: `specialty $20`,
    department: `department $20`,
    licenseNumber: `licenseNumber-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$20`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0021",
    name: `name $21`,
    specialty: `specialty $21`,
    department: `department $21`,
    licenseNumber: `licenseNumber-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$21`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0022",
    name: `name $22`,
    specialty: `specialty $22`,
    department: `department $22`,
    licenseNumber: `licenseNumber-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$22`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0023",
    name: `name $23`,
    specialty: `specialty $23`,
    department: `department $23`,
    licenseNumber: `licenseNumber-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$23`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0024",
    name: `name $24`,
    specialty: `specialty $24`,
    department: `department $24`,
    licenseNumber: `licenseNumber-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$24`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0025",
    name: `name $25`,
    specialty: `specialty $25`,
    department: `department $25`,
    licenseNumber: `licenseNumber-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$25`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0026",
    name: `name $26`,
    specialty: `specialty $26`,
    department: `department $26`,
    licenseNumber: `licenseNumber-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$26`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0027",
    name: `name $27`,
    specialty: `specialty $27`,
    department: `department $27`,
    licenseNumber: `licenseNumber-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$27`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0028",
    name: `name $28`,
    specialty: `specialty $28`,
    department: `department $28`,
    licenseNumber: `licenseNumber-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$28`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0029",
    name: `name $29`,
    specialty: `specialty $29`,
    department: `department $29`,
    licenseNumber: `licenseNumber-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$29`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0030",
    name: `name $30`,
    specialty: `specialty $30`,
    department: `department $30`,
    licenseNumber: `licenseNumber-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$30`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0031",
    name: `name $31`,
    specialty: `specialty $31`,
    department: `department $31`,
    licenseNumber: `licenseNumber-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$31`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0032",
    name: `name $32`,
    specialty: `specialty $32`,
    department: `department $32`,
    licenseNumber: `licenseNumber-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$32`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0033",
    name: `name $33`,
    specialty: `specialty $33`,
    department: `department $33`,
    licenseNumber: `licenseNumber-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$33`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0034",
    name: `name $34`,
    specialty: `specialty $34`,
    department: `department $34`,
    licenseNumber: `licenseNumber-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$34`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0035",
    name: `name $35`,
    specialty: `specialty $35`,
    department: `department $35`,
    licenseNumber: `licenseNumber-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$35`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0036",
    name: `name $36`,
    specialty: `specialty $36`,
    department: `department $36`,
    licenseNumber: `licenseNumber-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$36`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0037",
    name: `name $37`,
    specialty: `specialty $37`,
    department: `department $37`,
    licenseNumber: `licenseNumber-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$37`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0038",
    name: `name $38`,
    specialty: `specialty $38`,
    department: `department $38`,
    licenseNumber: `licenseNumber-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$38`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0039",
    name: `name $39`,
    specialty: `specialty $39`,
    department: `department $39`,
    licenseNumber: `licenseNumber-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$39`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0040",
    name: `name $40`,
    specialty: `specialty $40`,
    department: `department $40`,
    licenseNumber: `licenseNumber-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$40`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0041",
    name: `name $41`,
    specialty: `specialty $41`,
    department: `department $41`,
    licenseNumber: `licenseNumber-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$41`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0042",
    name: `name $42`,
    specialty: `specialty $42`,
    department: `department $42`,
    licenseNumber: `licenseNumber-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$42`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0043",
    name: `name $43`,
    specialty: `specialty $43`,
    department: `department $43`,
    licenseNumber: `licenseNumber-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$43`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0044",
    name: `name $44`,
    specialty: `specialty $44`,
    department: `department $44`,
    licenseNumber: `licenseNumber-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$44`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0045",
    name: `name $45`,
    specialty: `specialty $45`,
    department: `department $45`,
    licenseNumber: `licenseNumber-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$45`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0046",
    name: `name $46`,
    specialty: `specialty $46`,
    department: `department $46`,
    licenseNumber: `licenseNumber-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$46`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0047",
    name: `name $47`,
    specialty: `specialty $47`,
    department: `department $47`,
    licenseNumber: `licenseNumber-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$47`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0048",
    name: `name $48`,
    specialty: `specialty $48`,
    department: `department $48`,
    licenseNumber: `licenseNumber-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$48`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0049",
    name: `name $49`,
    specialty: `specialty $49`,
    department: `department $49`,
    licenseNumber: `licenseNumber-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$49`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0050",
    name: `name $50`,
    specialty: `specialty $50`,
    department: `department $50`,
    licenseNumber: `licenseNumber-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$50`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0051",
    name: `name $51`,
    specialty: `specialty $51`,
    department: `department $51`,
    licenseNumber: `licenseNumber-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$51`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0052",
    name: `name $52`,
    specialty: `specialty $52`,
    department: `department $52`,
    licenseNumber: `licenseNumber-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$52`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0053",
    name: `name $53`,
    specialty: `specialty $53`,
    department: `department $53`,
    licenseNumber: `licenseNumber-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$53`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0054",
    name: `name $54`,
    specialty: `specialty $54`,
    department: `department $54`,
    licenseNumber: `licenseNumber-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$54`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0055",
    name: `name $55`,
    specialty: `specialty $55`,
    department: `department $55`,
    licenseNumber: `licenseNumber-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$55`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0056",
    name: `name $56`,
    specialty: `specialty $56`,
    department: `department $56`,
    licenseNumber: `licenseNumber-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$56`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0057",
    name: `name $57`,
    specialty: `specialty $57`,
    department: `department $57`,
    licenseNumber: `licenseNumber-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$57`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0058",
    name: `name $58`,
    specialty: `specialty $58`,
    department: `department $58`,
    licenseNumber: `licenseNumber-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$58`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0059",
    name: `name $59`,
    specialty: `specialty $59`,
    department: `department $59`,
    licenseNumber: `licenseNumber-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$59`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    providerId: "PROVIDERID-0060",
    name: `name $60`,
    specialty: `specialty $60`,
    department: `department $60`,
    licenseNumber: `licenseNumber-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    experienceYears: `experienceYears-$60`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findProvidersById(records, id) {
  return records.find(record => record.providerId === id) ?? null;
}
export function filterProviders(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchProviders(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortProviders(records, field = "providerId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateProviders(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeProviders(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateProviders(records, id, patch = {}) {
  return records.map(record => record.providerId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeProviders(records, id) {
  return records.filter(record => record.providerId !== id);
}
export function upsertProviders(records, record) {
  const existing = findProvidersById(records, record.providerId);
  return existing ? updateProviders(records, record.providerId, record) : [...records, normalizeProviders(record)];
}
export function groupProvidersBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countProvidersBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupProvidersBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapProvidersToOptions(records, labelField = "name") {
  return records.map(record => ({ value: record.providerId, label: String(record[labelField] ?? record.providerId) }));
}
export function mergeProvidersLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.providerId === record.providerId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditProvidersChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateProvidersCompleteness(record = {}) {
  const required = ["providerId", "name", "specialty", "department", "licenseNumber"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Providers(record = {}) {
  const score = [record.name, record.specialty].filter(Boolean).length;
  return { rule: "providers-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Providers(record = {}) {
  const score = [record.specialty, record.department].filter(Boolean).length;
  return { rule: "providers-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Providers(record = {}) {
  const score = [record.department, record.licenseNumber].filter(Boolean).length;
  return { rule: "providers-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Providers(record = {}) {
  const score = [record.licenseNumber, record.status].filter(Boolean).length;
  return { rule: "providers-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Providers(record = {}) {
  const score = [record.status, record.experienceYears].filter(Boolean).length;
  return { rule: "providers-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Providers(record = {}) {
  const score = [record.experienceYears, record.providerId].filter(Boolean).length;
  return { rule: "providers-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Providers(record = {}) {
  const score = [record.providerId, record.name].filter(Boolean).length;
  return { rule: "providers-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Providers(record = {}) {
  const score = [record.name, record.specialty].filter(Boolean).length;
  return { rule: "providers-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Providers(record = {}) {
  const score = [record.specialty, record.department].filter(Boolean).length;
  return { rule: "providers-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Providers(record = {}) {
  const score = [record.department, record.licenseNumber].filter(Boolean).length;
  return { rule: "providers-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Providers(record = {}) {
  const score = [record.licenseNumber, record.status].filter(Boolean).length;
  return { rule: "providers-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Providers(record = {}) {
  const score = [record.status, record.experienceYears].filter(Boolean).length;
  return { rule: "providers-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
