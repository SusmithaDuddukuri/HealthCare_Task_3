/** CareTeam domain service for VitaCare healthcare operations. */
export const CareTeamFields = ["teamId", "patientId", "providerId", "role", "assignedAt", "endedAt", "status"];
export const CareTeamStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createCareTeam(input = {}) {
  const now = new Date().toISOString();
  return {
    teamId: input.teamId ?? null,
    patientId: input.patientId ?? null,
    providerId: input.providerId ?? null,
    role: input.role ?? null,
    assignedAt: input.assignedAt ?? null,
    endedAt: input.endedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeCareTeam(record = {}) {
  const normalized = createCareTeam(record);
  if (typeof normalized.teamId === "string") normalized.teamId = normalized.teamId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.role === "string") normalized.role = normalized.role.trim();
  if (typeof normalized.assignedAt === "string") normalized.assignedAt = normalized.assignedAt.trim();
  if (typeof normalized.endedAt === "string") normalized.endedAt = normalized.endedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateCareTeam(record = {}) {
  const errors = {};
  if (record.teamId === null || record.teamId === undefined || record.teamId === "") errors.teamId = "teamId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.role === null || record.role === undefined || record.role === "") errors.role = "role is required";
  if (record.assignedAt === null || record.assignedAt === undefined || record.assignedAt === "") errors.assignedAt = "assignedAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleCareTeamRecords = [
  {
    teamId: "TEAMID-0001",
    patientId: "PATIENTID-0001",
    providerId: "PROVIDERID-0001",
    role: `role-$1`,
    assignedAt: "2026-09-02",
    endedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0002",
    patientId: "PATIENTID-0002",
    providerId: "PROVIDERID-0002",
    role: `role-$2`,
    assignedAt: "2026-09-03",
    endedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0003",
    patientId: "PATIENTID-0003",
    providerId: "PROVIDERID-0003",
    role: `role-$3`,
    assignedAt: "2026-09-04",
    endedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0004",
    patientId: "PATIENTID-0004",
    providerId: "PROVIDERID-0004",
    role: `role-$4`,
    assignedAt: "2026-09-05",
    endedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0005",
    patientId: "PATIENTID-0005",
    providerId: "PROVIDERID-0005",
    role: `role-$5`,
    assignedAt: "2026-09-06",
    endedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0006",
    patientId: "PATIENTID-0006",
    providerId: "PROVIDERID-0006",
    role: `role-$6`,
    assignedAt: "2026-09-07",
    endedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0007",
    patientId: "PATIENTID-0007",
    providerId: "PROVIDERID-0007",
    role: `role-$7`,
    assignedAt: "2026-09-08",
    endedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0008",
    patientId: "PATIENTID-0008",
    providerId: "PROVIDERID-0008",
    role: `role-$8`,
    assignedAt: "2026-09-09",
    endedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0009",
    patientId: "PATIENTID-0009",
    providerId: "PROVIDERID-0009",
    role: `role-$9`,
    assignedAt: "2026-09-10",
    endedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0010",
    patientId: "PATIENTID-0010",
    providerId: "PROVIDERID-0010",
    role: `role-$10`,
    assignedAt: "2026-09-11",
    endedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0011",
    patientId: "PATIENTID-0011",
    providerId: "PROVIDERID-0011",
    role: `role-$11`,
    assignedAt: "2026-09-12",
    endedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0012",
    patientId: "PATIENTID-0012",
    providerId: "PROVIDERID-0012",
    role: `role-$12`,
    assignedAt: "2026-09-13",
    endedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0013",
    patientId: "PATIENTID-0013",
    providerId: "PROVIDERID-0013",
    role: `role-$13`,
    assignedAt: "2026-09-14",
    endedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0014",
    patientId: "PATIENTID-0014",
    providerId: "PROVIDERID-0014",
    role: `role-$14`,
    assignedAt: "2026-09-15",
    endedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0015",
    patientId: "PATIENTID-0015",
    providerId: "PROVIDERID-0015",
    role: `role-$15`,
    assignedAt: "2026-09-16",
    endedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0016",
    patientId: "PATIENTID-0016",
    providerId: "PROVIDERID-0016",
    role: `role-$16`,
    assignedAt: "2026-09-17",
    endedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0017",
    patientId: "PATIENTID-0017",
    providerId: "PROVIDERID-0017",
    role: `role-$17`,
    assignedAt: "2026-09-18",
    endedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0018",
    patientId: "PATIENTID-0018",
    providerId: "PROVIDERID-0018",
    role: `role-$18`,
    assignedAt: "2026-09-19",
    endedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0019",
    patientId: "PATIENTID-0019",
    providerId: "PROVIDERID-0019",
    role: `role-$19`,
    assignedAt: "2026-09-20",
    endedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0020",
    patientId: "PATIENTID-0020",
    providerId: "PROVIDERID-0020",
    role: `role-$20`,
    assignedAt: "2026-09-21",
    endedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0021",
    patientId: "PATIENTID-0021",
    providerId: "PROVIDERID-0021",
    role: `role-$21`,
    assignedAt: "2026-09-22",
    endedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0022",
    patientId: "PATIENTID-0022",
    providerId: "PROVIDERID-0022",
    role: `role-$22`,
    assignedAt: "2026-09-23",
    endedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0023",
    patientId: "PATIENTID-0023",
    providerId: "PROVIDERID-0023",
    role: `role-$23`,
    assignedAt: "2026-09-24",
    endedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0024",
    patientId: "PATIENTID-0024",
    providerId: "PROVIDERID-0024",
    role: `role-$24`,
    assignedAt: "2026-09-25",
    endedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0025",
    patientId: "PATIENTID-0025",
    providerId: "PROVIDERID-0025",
    role: `role-$25`,
    assignedAt: "2026-09-26",
    endedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0026",
    patientId: "PATIENTID-0026",
    providerId: "PROVIDERID-0026",
    role: `role-$26`,
    assignedAt: "2026-09-27",
    endedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0027",
    patientId: "PATIENTID-0027",
    providerId: "PROVIDERID-0027",
    role: `role-$27`,
    assignedAt: "2026-09-28",
    endedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0028",
    patientId: "PATIENTID-0028",
    providerId: "PROVIDERID-0028",
    role: `role-$28`,
    assignedAt: "2026-09-01",
    endedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0029",
    patientId: "PATIENTID-0029",
    providerId: "PROVIDERID-0029",
    role: `role-$29`,
    assignedAt: "2026-09-02",
    endedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0030",
    patientId: "PATIENTID-0030",
    providerId: "PROVIDERID-0030",
    role: `role-$30`,
    assignedAt: "2026-09-03",
    endedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0031",
    patientId: "PATIENTID-0031",
    providerId: "PROVIDERID-0031",
    role: `role-$31`,
    assignedAt: "2026-09-04",
    endedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0032",
    patientId: "PATIENTID-0032",
    providerId: "PROVIDERID-0032",
    role: `role-$32`,
    assignedAt: "2026-09-05",
    endedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0033",
    patientId: "PATIENTID-0033",
    providerId: "PROVIDERID-0033",
    role: `role-$33`,
    assignedAt: "2026-09-06",
    endedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0034",
    patientId: "PATIENTID-0034",
    providerId: "PROVIDERID-0034",
    role: `role-$34`,
    assignedAt: "2026-09-07",
    endedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0035",
    patientId: "PATIENTID-0035",
    providerId: "PROVIDERID-0035",
    role: `role-$35`,
    assignedAt: "2026-09-08",
    endedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0036",
    patientId: "PATIENTID-0036",
    providerId: "PROVIDERID-0036",
    role: `role-$36`,
    assignedAt: "2026-09-09",
    endedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0037",
    patientId: "PATIENTID-0037",
    providerId: "PROVIDERID-0037",
    role: `role-$37`,
    assignedAt: "2026-09-10",
    endedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0038",
    patientId: "PATIENTID-0038",
    providerId: "PROVIDERID-0038",
    role: `role-$38`,
    assignedAt: "2026-09-11",
    endedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0039",
    patientId: "PATIENTID-0039",
    providerId: "PROVIDERID-0039",
    role: `role-$39`,
    assignedAt: "2026-09-12",
    endedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0040",
    patientId: "PATIENTID-0040",
    providerId: "PROVIDERID-0040",
    role: `role-$40`,
    assignedAt: "2026-09-13",
    endedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0041",
    patientId: "PATIENTID-0041",
    providerId: "PROVIDERID-0041",
    role: `role-$41`,
    assignedAt: "2026-09-14",
    endedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0042",
    patientId: "PATIENTID-0042",
    providerId: "PROVIDERID-0042",
    role: `role-$42`,
    assignedAt: "2026-09-15",
    endedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0043",
    patientId: "PATIENTID-0043",
    providerId: "PROVIDERID-0043",
    role: `role-$43`,
    assignedAt: "2026-09-16",
    endedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0044",
    patientId: "PATIENTID-0044",
    providerId: "PROVIDERID-0044",
    role: `role-$44`,
    assignedAt: "2026-09-17",
    endedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0045",
    patientId: "PATIENTID-0045",
    providerId: "PROVIDERID-0045",
    role: `role-$45`,
    assignedAt: "2026-09-18",
    endedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0046",
    patientId: "PATIENTID-0046",
    providerId: "PROVIDERID-0046",
    role: `role-$46`,
    assignedAt: "2026-09-19",
    endedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0047",
    patientId: "PATIENTID-0047",
    providerId: "PROVIDERID-0047",
    role: `role-$47`,
    assignedAt: "2026-09-20",
    endedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0048",
    patientId: "PATIENTID-0048",
    providerId: "PROVIDERID-0048",
    role: `role-$48`,
    assignedAt: "2026-09-21",
    endedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0049",
    patientId: "PATIENTID-0049",
    providerId: "PROVIDERID-0049",
    role: `role-$49`,
    assignedAt: "2026-09-22",
    endedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0050",
    patientId: "PATIENTID-0050",
    providerId: "PROVIDERID-0050",
    role: `role-$50`,
    assignedAt: "2026-09-23",
    endedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0051",
    patientId: "PATIENTID-0051",
    providerId: "PROVIDERID-0051",
    role: `role-$51`,
    assignedAt: "2026-09-24",
    endedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0052",
    patientId: "PATIENTID-0052",
    providerId: "PROVIDERID-0052",
    role: `role-$52`,
    assignedAt: "2026-09-25",
    endedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0053",
    patientId: "PATIENTID-0053",
    providerId: "PROVIDERID-0053",
    role: `role-$53`,
    assignedAt: "2026-09-26",
    endedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0054",
    patientId: "PATIENTID-0054",
    providerId: "PROVIDERID-0054",
    role: `role-$54`,
    assignedAt: "2026-09-27",
    endedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0055",
    patientId: "PATIENTID-0055",
    providerId: "PROVIDERID-0055",
    role: `role-$55`,
    assignedAt: "2026-09-28",
    endedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0056",
    patientId: "PATIENTID-0056",
    providerId: "PROVIDERID-0056",
    role: `role-$56`,
    assignedAt: "2026-09-01",
    endedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0057",
    patientId: "PATIENTID-0057",
    providerId: "PROVIDERID-0057",
    role: `role-$57`,
    assignedAt: "2026-09-02",
    endedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0058",
    patientId: "PATIENTID-0058",
    providerId: "PROVIDERID-0058",
    role: `role-$58`,
    assignedAt: "2026-09-03",
    endedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0059",
    patientId: "PATIENTID-0059",
    providerId: "PROVIDERID-0059",
    role: `role-$59`,
    assignedAt: "2026-09-04",
    endedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    teamId: "TEAMID-0060",
    patientId: "PATIENTID-0060",
    providerId: "PROVIDERID-0060",
    role: `role-$60`,
    assignedAt: "2026-09-05",
    endedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findCareTeamById(records, id) {
  return records.find(record => record.teamId === id) ?? null;
}
export function filterCareTeam(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchCareTeam(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortCareTeam(records, field = "teamId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateCareTeam(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeCareTeam(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateCareTeam(records, id, patch = {}) {
  return records.map(record => record.teamId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeCareTeam(records, id) {
  return records.filter(record => record.teamId !== id);
}
export function upsertCareTeam(records, record) {
  const existing = findCareTeamById(records, record.teamId);
  return existing ? updateCareTeam(records, record.teamId, record) : [...records, normalizeCareTeam(record)];
}
export function groupCareTeamBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countCareTeamBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupCareTeamBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapCareTeamToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.teamId, label: String(record[labelField] ?? record.teamId) }));
}
export function mergeCareTeamLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.teamId === record.teamId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditCareTeamChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateCareTeamCompleteness(record = {}) {
  const required = ["teamId", "patientId", "providerId", "role", "assignedAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1CareTeam(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "care_team-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2CareTeam(record = {}) {
  const score = [record.providerId, record.role].filter(Boolean).length;
  return { rule: "care_team-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3CareTeam(record = {}) {
  const score = [record.role, record.assignedAt].filter(Boolean).length;
  return { rule: "care_team-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4CareTeam(record = {}) {
  const score = [record.assignedAt, record.endedAt].filter(Boolean).length;
  return { rule: "care_team-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5CareTeam(record = {}) {
  const score = [record.endedAt, record.status].filter(Boolean).length;
  return { rule: "care_team-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6CareTeam(record = {}) {
  const score = [record.status, record.teamId].filter(Boolean).length;
  return { rule: "care_team-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7CareTeam(record = {}) {
  const score = [record.teamId, record.patientId].filter(Boolean).length;
  return { rule: "care_team-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8CareTeam(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "care_team-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9CareTeam(record = {}) {
  const score = [record.providerId, record.role].filter(Boolean).length;
  return { rule: "care_team-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10CareTeam(record = {}) {
  const score = [record.role, record.assignedAt].filter(Boolean).length;
  return { rule: "care_team-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11CareTeam(record = {}) {
  const score = [record.assignedAt, record.endedAt].filter(Boolean).length;
  return { rule: "care_team-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12CareTeam(record = {}) {
  const score = [record.endedAt, record.status].filter(Boolean).length;
  return { rule: "care_team-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
