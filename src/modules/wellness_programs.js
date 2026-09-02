/** WellnessPrograms domain service for VitaCare healthcare operations. */
export const WellnessProgramsFields = ["programId", "name", "category", "durationDays", "coachId", "capacity", "status"];
export const WellnessProgramsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createWellnessPrograms(input = {}) {
  const now = new Date().toISOString();
  return {
    programId: input.programId ?? null,
    name: input.name ?? null,
    category: input.category ?? null,
    durationDays: input.durationDays ?? null,
    coachId: input.coachId ?? null,
    capacity: input.capacity ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeWellnessPrograms(record = {}) {
  const normalized = createWellnessPrograms(record);
  if (typeof normalized.programId === "string") normalized.programId = normalized.programId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.category === "string") normalized.category = normalized.category.trim();
  if (typeof normalized.durationDays === "string") normalized.durationDays = normalized.durationDays.trim();
  if (typeof normalized.coachId === "string") normalized.coachId = normalized.coachId.trim();
  if (typeof normalized.capacity === "string") normalized.capacity = normalized.capacity.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateWellnessPrograms(record = {}) {
  const errors = {};
  if (record.programId === null || record.programId === undefined || record.programId === "") errors.programId = "programId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.category === null || record.category === undefined || record.category === "") errors.category = "category is required";
  if (record.durationDays === null || record.durationDays === undefined || record.durationDays === "") errors.durationDays = "durationDays is required";
  if (record.coachId === null || record.coachId === undefined || record.coachId === "") errors.coachId = "coachId is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleWellnessProgramsRecords = [
  {
    programId: "PROGRAMID-0001",
    name: `name $1`,
    category: `category $1`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0001",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0002",
    name: `name $2`,
    category: `category $2`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0002",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0003",
    name: `name $3`,
    category: `category $3`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0003",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0004",
    name: `name $4`,
    category: `category $4`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0004",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0005",
    name: `name $5`,
    category: `category $5`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0005",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0006",
    name: `name $6`,
    category: `category $6`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0006",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0007",
    name: `name $7`,
    category: `category $7`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0007",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0008",
    name: `name $8`,
    category: `category $8`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0008",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0009",
    name: `name $9`,
    category: `category $9`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0009",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0010",
    name: `name $10`,
    category: `category $10`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0010",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0011",
    name: `name $11`,
    category: `category $11`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0011",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0012",
    name: `name $12`,
    category: `category $12`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0012",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0013",
    name: `name $13`,
    category: `category $13`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0013",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0014",
    name: `name $14`,
    category: `category $14`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0014",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0015",
    name: `name $15`,
    category: `category $15`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0015",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0016",
    name: `name $16`,
    category: `category $16`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0016",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0017",
    name: `name $17`,
    category: `category $17`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0017",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0018",
    name: `name $18`,
    category: `category $18`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0018",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0019",
    name: `name $19`,
    category: `category $19`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0019",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0020",
    name: `name $20`,
    category: `category $20`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0020",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0021",
    name: `name $21`,
    category: `category $21`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0021",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0022",
    name: `name $22`,
    category: `category $22`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0022",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0023",
    name: `name $23`,
    category: `category $23`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0023",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0024",
    name: `name $24`,
    category: `category $24`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0024",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0025",
    name: `name $25`,
    category: `category $25`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0025",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0026",
    name: `name $26`,
    category: `category $26`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0026",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0027",
    name: `name $27`,
    category: `category $27`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0027",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0028",
    name: `name $28`,
    category: `category $28`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0028",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0029",
    name: `name $29`,
    category: `category $29`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0029",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0030",
    name: `name $30`,
    category: `category $30`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0030",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0031",
    name: `name $31`,
    category: `category $31`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0031",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0032",
    name: `name $32`,
    category: `category $32`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0032",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0033",
    name: `name $33`,
    category: `category $33`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0033",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0034",
    name: `name $34`,
    category: `category $34`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0034",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0035",
    name: `name $35`,
    category: `category $35`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0035",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0036",
    name: `name $36`,
    category: `category $36`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0036",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0037",
    name: `name $37`,
    category: `category $37`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0037",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0038",
    name: `name $38`,
    category: `category $38`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0038",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0039",
    name: `name $39`,
    category: `category $39`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0039",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0040",
    name: `name $40`,
    category: `category $40`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0040",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0041",
    name: `name $41`,
    category: `category $41`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0041",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0042",
    name: `name $42`,
    category: `category $42`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0042",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0043",
    name: `name $43`,
    category: `category $43`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0043",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0044",
    name: `name $44`,
    category: `category $44`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0044",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0045",
    name: `name $45`,
    category: `category $45`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0045",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0046",
    name: `name $46`,
    category: `category $46`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0046",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0047",
    name: `name $47`,
    category: `category $47`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0047",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0048",
    name: `name $48`,
    category: `category $48`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0048",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0049",
    name: `name $49`,
    category: `category $49`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0049",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0050",
    name: `name $50`,
    category: `category $50`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0050",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0051",
    name: `name $51`,
    category: `category $51`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0051",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0052",
    name: `name $52`,
    category: `category $52`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0052",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0053",
    name: `name $53`,
    category: `category $53`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0053",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0054",
    name: `name $54`,
    category: `category $54`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0054",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0055",
    name: `name $55`,
    category: `category $55`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0055",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0056",
    name: `name $56`,
    category: `category $56`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0056",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0057",
    name: `name $57`,
    category: `category $57`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0057",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0058",
    name: `name $58`,
    category: `category $58`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0058",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0059",
    name: `name $59`,
    category: `category $59`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0059",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    programId: "PROGRAMID-0060",
    name: `name $60`,
    category: `category $60`,
    durationDays: (i % 20) + 1,
    coachId: "COACHID-0060",
    capacity: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findWellnessProgramsById(records, id) {
  return records.find(record => record.programId === id) ?? null;
}
export function filterWellnessPrograms(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchWellnessPrograms(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortWellnessPrograms(records, field = "programId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateWellnessPrograms(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeWellnessPrograms(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateWellnessPrograms(records, id, patch = {}) {
  return records.map(record => record.programId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeWellnessPrograms(records, id) {
  return records.filter(record => record.programId !== id);
}
export function upsertWellnessPrograms(records, record) {
  const existing = findWellnessProgramsById(records, record.programId);
  return existing ? updateWellnessPrograms(records, record.programId, record) : [...records, normalizeWellnessPrograms(record)];
}
export function groupWellnessProgramsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countWellnessProgramsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupWellnessProgramsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapWellnessProgramsToOptions(records, labelField = "name") {
  return records.map(record => ({ value: record.programId, label: String(record[labelField] ?? record.programId) }));
}
export function mergeWellnessProgramsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.programId === record.programId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditWellnessProgramsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateWellnessProgramsCompleteness(record = {}) {
  const required = ["programId", "name", "category", "durationDays", "coachId"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1WellnessPrograms(record = {}) {
  const score = [record.name, record.category].filter(Boolean).length;
  return { rule: "wellness_programs-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2WellnessPrograms(record = {}) {
  const score = [record.category, record.durationDays].filter(Boolean).length;
  return { rule: "wellness_programs-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3WellnessPrograms(record = {}) {
  const score = [record.durationDays, record.coachId].filter(Boolean).length;
  return { rule: "wellness_programs-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4WellnessPrograms(record = {}) {
  const score = [record.coachId, record.capacity].filter(Boolean).length;
  return { rule: "wellness_programs-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5WellnessPrograms(record = {}) {
  const score = [record.capacity, record.status].filter(Boolean).length;
  return { rule: "wellness_programs-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6WellnessPrograms(record = {}) {
  const score = [record.status, record.programId].filter(Boolean).length;
  return { rule: "wellness_programs-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7WellnessPrograms(record = {}) {
  const score = [record.programId, record.name].filter(Boolean).length;
  return { rule: "wellness_programs-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8WellnessPrograms(record = {}) {
  const score = [record.name, record.category].filter(Boolean).length;
  return { rule: "wellness_programs-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9WellnessPrograms(record = {}) {
  const score = [record.category, record.durationDays].filter(Boolean).length;
  return { rule: "wellness_programs-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10WellnessPrograms(record = {}) {
  const score = [record.durationDays, record.coachId].filter(Boolean).length;
  return { rule: "wellness_programs-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11WellnessPrograms(record = {}) {
  const score = [record.coachId, record.capacity].filter(Boolean).length;
  return { rule: "wellness_programs-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12WellnessPrograms(record = {}) {
  const score = [record.capacity, record.status].filter(Boolean).length;
  return { rule: "wellness_programs-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
