/** ActionItems domain service for VitaCare healthcare operations. */
export const ActionItemsFields = ["actionId", "incidentId", "description", "ownerId", "dueDate", "completedAt", "status"];
export const ActionItemsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createActionItems(input = {}) {
  const now = new Date().toISOString();
  return {
    actionId: input.actionId ?? null,
    incidentId: input.incidentId ?? null,
    description: input.description ?? null,
    ownerId: input.ownerId ?? null,
    dueDate: input.dueDate ?? null,
    completedAt: input.completedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeActionItems(record = {}) {
  const normalized = createActionItems(record);
  if (typeof normalized.actionId === "string") normalized.actionId = normalized.actionId.trim();
  if (typeof normalized.incidentId === "string") normalized.incidentId = normalized.incidentId.trim();
  if (typeof normalized.description === "string") normalized.description = normalized.description.trim();
  if (typeof normalized.ownerId === "string") normalized.ownerId = normalized.ownerId.trim();
  if (typeof normalized.dueDate === "string") normalized.dueDate = normalized.dueDate.trim();
  if (typeof normalized.completedAt === "string") normalized.completedAt = normalized.completedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateActionItems(record = {}) {
  const errors = {};
  if (record.actionId === null || record.actionId === undefined || record.actionId === "") errors.actionId = "actionId is required";
  if (record.incidentId === null || record.incidentId === undefined || record.incidentId === "") errors.incidentId = "incidentId is required";
  if (record.description === null || record.description === undefined || record.description === "") errors.description = "description is required";
  if (record.ownerId === null || record.ownerId === undefined || record.ownerId === "") errors.ownerId = "ownerId is required";
  if (record.dueDate === null || record.dueDate === undefined || record.dueDate === "") errors.dueDate = "dueDate is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleActionItemsRecords = [
  {
    actionId: "ACTIONID-0001",
    incidentId: "INCIDENTID-0001",
    description: `description $1`,
    ownerId: "OWNERID-0001",
    dueDate: "2026-09-02",
    completedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0002",
    incidentId: "INCIDENTID-0002",
    description: `description $2`,
    ownerId: "OWNERID-0002",
    dueDate: "2026-09-03",
    completedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0003",
    incidentId: "INCIDENTID-0003",
    description: `description $3`,
    ownerId: "OWNERID-0003",
    dueDate: "2026-09-04",
    completedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0004",
    incidentId: "INCIDENTID-0004",
    description: `description $4`,
    ownerId: "OWNERID-0004",
    dueDate: "2026-09-05",
    completedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0005",
    incidentId: "INCIDENTID-0005",
    description: `description $5`,
    ownerId: "OWNERID-0005",
    dueDate: "2026-09-06",
    completedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0006",
    incidentId: "INCIDENTID-0006",
    description: `description $6`,
    ownerId: "OWNERID-0006",
    dueDate: "2026-09-07",
    completedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0007",
    incidentId: "INCIDENTID-0007",
    description: `description $7`,
    ownerId: "OWNERID-0007",
    dueDate: "2026-09-08",
    completedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0008",
    incidentId: "INCIDENTID-0008",
    description: `description $8`,
    ownerId: "OWNERID-0008",
    dueDate: "2026-09-09",
    completedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0009",
    incidentId: "INCIDENTID-0009",
    description: `description $9`,
    ownerId: "OWNERID-0009",
    dueDate: "2026-09-10",
    completedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0010",
    incidentId: "INCIDENTID-0010",
    description: `description $10`,
    ownerId: "OWNERID-0010",
    dueDate: "2026-09-11",
    completedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0011",
    incidentId: "INCIDENTID-0011",
    description: `description $11`,
    ownerId: "OWNERID-0011",
    dueDate: "2026-09-12",
    completedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0012",
    incidentId: "INCIDENTID-0012",
    description: `description $12`,
    ownerId: "OWNERID-0012",
    dueDate: "2026-09-13",
    completedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0013",
    incidentId: "INCIDENTID-0013",
    description: `description $13`,
    ownerId: "OWNERID-0013",
    dueDate: "2026-09-14",
    completedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0014",
    incidentId: "INCIDENTID-0014",
    description: `description $14`,
    ownerId: "OWNERID-0014",
    dueDate: "2026-09-15",
    completedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0015",
    incidentId: "INCIDENTID-0015",
    description: `description $15`,
    ownerId: "OWNERID-0015",
    dueDate: "2026-09-16",
    completedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0016",
    incidentId: "INCIDENTID-0016",
    description: `description $16`,
    ownerId: "OWNERID-0016",
    dueDate: "2026-09-17",
    completedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0017",
    incidentId: "INCIDENTID-0017",
    description: `description $17`,
    ownerId: "OWNERID-0017",
    dueDate: "2026-09-18",
    completedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0018",
    incidentId: "INCIDENTID-0018",
    description: `description $18`,
    ownerId: "OWNERID-0018",
    dueDate: "2026-09-19",
    completedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0019",
    incidentId: "INCIDENTID-0019",
    description: `description $19`,
    ownerId: "OWNERID-0019",
    dueDate: "2026-09-20",
    completedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0020",
    incidentId: "INCIDENTID-0020",
    description: `description $20`,
    ownerId: "OWNERID-0020",
    dueDate: "2026-09-21",
    completedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0021",
    incidentId: "INCIDENTID-0021",
    description: `description $21`,
    ownerId: "OWNERID-0021",
    dueDate: "2026-09-22",
    completedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0022",
    incidentId: "INCIDENTID-0022",
    description: `description $22`,
    ownerId: "OWNERID-0022",
    dueDate: "2026-09-23",
    completedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0023",
    incidentId: "INCIDENTID-0023",
    description: `description $23`,
    ownerId: "OWNERID-0023",
    dueDate: "2026-09-24",
    completedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0024",
    incidentId: "INCIDENTID-0024",
    description: `description $24`,
    ownerId: "OWNERID-0024",
    dueDate: "2026-09-25",
    completedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0025",
    incidentId: "INCIDENTID-0025",
    description: `description $25`,
    ownerId: "OWNERID-0025",
    dueDate: "2026-09-26",
    completedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0026",
    incidentId: "INCIDENTID-0026",
    description: `description $26`,
    ownerId: "OWNERID-0026",
    dueDate: "2026-09-27",
    completedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0027",
    incidentId: "INCIDENTID-0027",
    description: `description $27`,
    ownerId: "OWNERID-0027",
    dueDate: "2026-09-28",
    completedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0028",
    incidentId: "INCIDENTID-0028",
    description: `description $28`,
    ownerId: "OWNERID-0028",
    dueDate: "2026-09-01",
    completedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0029",
    incidentId: "INCIDENTID-0029",
    description: `description $29`,
    ownerId: "OWNERID-0029",
    dueDate: "2026-09-02",
    completedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0030",
    incidentId: "INCIDENTID-0030",
    description: `description $30`,
    ownerId: "OWNERID-0030",
    dueDate: "2026-09-03",
    completedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0031",
    incidentId: "INCIDENTID-0031",
    description: `description $31`,
    ownerId: "OWNERID-0031",
    dueDate: "2026-09-04",
    completedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0032",
    incidentId: "INCIDENTID-0032",
    description: `description $32`,
    ownerId: "OWNERID-0032",
    dueDate: "2026-09-05",
    completedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0033",
    incidentId: "INCIDENTID-0033",
    description: `description $33`,
    ownerId: "OWNERID-0033",
    dueDate: "2026-09-06",
    completedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0034",
    incidentId: "INCIDENTID-0034",
    description: `description $34`,
    ownerId: "OWNERID-0034",
    dueDate: "2026-09-07",
    completedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0035",
    incidentId: "INCIDENTID-0035",
    description: `description $35`,
    ownerId: "OWNERID-0035",
    dueDate: "2026-09-08",
    completedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0036",
    incidentId: "INCIDENTID-0036",
    description: `description $36`,
    ownerId: "OWNERID-0036",
    dueDate: "2026-09-09",
    completedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0037",
    incidentId: "INCIDENTID-0037",
    description: `description $37`,
    ownerId: "OWNERID-0037",
    dueDate: "2026-09-10",
    completedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0038",
    incidentId: "INCIDENTID-0038",
    description: `description $38`,
    ownerId: "OWNERID-0038",
    dueDate: "2026-09-11",
    completedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0039",
    incidentId: "INCIDENTID-0039",
    description: `description $39`,
    ownerId: "OWNERID-0039",
    dueDate: "2026-09-12",
    completedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0040",
    incidentId: "INCIDENTID-0040",
    description: `description $40`,
    ownerId: "OWNERID-0040",
    dueDate: "2026-09-13",
    completedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0041",
    incidentId: "INCIDENTID-0041",
    description: `description $41`,
    ownerId: "OWNERID-0041",
    dueDate: "2026-09-14",
    completedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0042",
    incidentId: "INCIDENTID-0042",
    description: `description $42`,
    ownerId: "OWNERID-0042",
    dueDate: "2026-09-15",
    completedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0043",
    incidentId: "INCIDENTID-0043",
    description: `description $43`,
    ownerId: "OWNERID-0043",
    dueDate: "2026-09-16",
    completedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0044",
    incidentId: "INCIDENTID-0044",
    description: `description $44`,
    ownerId: "OWNERID-0044",
    dueDate: "2026-09-17",
    completedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0045",
    incidentId: "INCIDENTID-0045",
    description: `description $45`,
    ownerId: "OWNERID-0045",
    dueDate: "2026-09-18",
    completedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0046",
    incidentId: "INCIDENTID-0046",
    description: `description $46`,
    ownerId: "OWNERID-0046",
    dueDate: "2026-09-19",
    completedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0047",
    incidentId: "INCIDENTID-0047",
    description: `description $47`,
    ownerId: "OWNERID-0047",
    dueDate: "2026-09-20",
    completedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0048",
    incidentId: "INCIDENTID-0048",
    description: `description $48`,
    ownerId: "OWNERID-0048",
    dueDate: "2026-09-21",
    completedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0049",
    incidentId: "INCIDENTID-0049",
    description: `description $49`,
    ownerId: "OWNERID-0049",
    dueDate: "2026-09-22",
    completedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0050",
    incidentId: "INCIDENTID-0050",
    description: `description $50`,
    ownerId: "OWNERID-0050",
    dueDate: "2026-09-23",
    completedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0051",
    incidentId: "INCIDENTID-0051",
    description: `description $51`,
    ownerId: "OWNERID-0051",
    dueDate: "2026-09-24",
    completedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0052",
    incidentId: "INCIDENTID-0052",
    description: `description $52`,
    ownerId: "OWNERID-0052",
    dueDate: "2026-09-25",
    completedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0053",
    incidentId: "INCIDENTID-0053",
    description: `description $53`,
    ownerId: "OWNERID-0053",
    dueDate: "2026-09-26",
    completedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0054",
    incidentId: "INCIDENTID-0054",
    description: `description $54`,
    ownerId: "OWNERID-0054",
    dueDate: "2026-09-27",
    completedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0055",
    incidentId: "INCIDENTID-0055",
    description: `description $55`,
    ownerId: "OWNERID-0055",
    dueDate: "2026-09-28",
    completedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0056",
    incidentId: "INCIDENTID-0056",
    description: `description $56`,
    ownerId: "OWNERID-0056",
    dueDate: "2026-09-01",
    completedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0057",
    incidentId: "INCIDENTID-0057",
    description: `description $57`,
    ownerId: "OWNERID-0057",
    dueDate: "2026-09-02",
    completedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0058",
    incidentId: "INCIDENTID-0058",
    description: `description $58`,
    ownerId: "OWNERID-0058",
    dueDate: "2026-09-03",
    completedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0059",
    incidentId: "INCIDENTID-0059",
    description: `description $59`,
    ownerId: "OWNERID-0059",
    dueDate: "2026-09-04",
    completedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    actionId: "ACTIONID-0060",
    incidentId: "INCIDENTID-0060",
    description: `description $60`,
    ownerId: "OWNERID-0060",
    dueDate: "2026-09-05",
    completedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findActionItemsById(records, id) {
  return records.find(record => record.actionId === id) ?? null;
}
export function filterActionItems(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchActionItems(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortActionItems(records, field = "actionId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateActionItems(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeActionItems(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateActionItems(records, id, patch = {}) {
  return records.map(record => record.actionId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeActionItems(records, id) {
  return records.filter(record => record.actionId !== id);
}
export function upsertActionItems(records, record) {
  const existing = findActionItemsById(records, record.actionId);
  return existing ? updateActionItems(records, record.actionId, record) : [...records, normalizeActionItems(record)];
}
export function groupActionItemsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countActionItemsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupActionItemsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapActionItemsToOptions(records, labelField = "incidentId") {
  return records.map(record => ({ value: record.actionId, label: String(record[labelField] ?? record.actionId) }));
}
export function mergeActionItemsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.actionId === record.actionId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditActionItemsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateActionItemsCompleteness(record = {}) {
  const required = ["actionId", "incidentId", "description", "ownerId", "dueDate"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1ActionItems(record = {}) {
  const score = [record.incidentId, record.description].filter(Boolean).length;
  return { rule: "action_items-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2ActionItems(record = {}) {
  const score = [record.description, record.ownerId].filter(Boolean).length;
  return { rule: "action_items-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3ActionItems(record = {}) {
  const score = [record.ownerId, record.dueDate].filter(Boolean).length;
  return { rule: "action_items-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4ActionItems(record = {}) {
  const score = [record.dueDate, record.completedAt].filter(Boolean).length;
  return { rule: "action_items-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5ActionItems(record = {}) {
  const score = [record.completedAt, record.status].filter(Boolean).length;
  return { rule: "action_items-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6ActionItems(record = {}) {
  const score = [record.status, record.actionId].filter(Boolean).length;
  return { rule: "action_items-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7ActionItems(record = {}) {
  const score = [record.actionId, record.incidentId].filter(Boolean).length;
  return { rule: "action_items-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8ActionItems(record = {}) {
  const score = [record.incidentId, record.description].filter(Boolean).length;
  return { rule: "action_items-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9ActionItems(record = {}) {
  const score = [record.description, record.ownerId].filter(Boolean).length;
  return { rule: "action_items-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10ActionItems(record = {}) {
  const score = [record.ownerId, record.dueDate].filter(Boolean).length;
  return { rule: "action_items-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11ActionItems(record = {}) {
  const score = [record.dueDate, record.completedAt].filter(Boolean).length;
  return { rule: "action_items-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12ActionItems(record = {}) {
  const score = [record.completedAt, record.status].filter(Boolean).length;
  return { rule: "action_items-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
