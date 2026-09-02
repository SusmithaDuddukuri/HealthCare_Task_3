/** CarePlans domain service for VitaCare healthcare operations. */
export const CarePlansFields = ["planId", "patientId", "providerId", "goal", "priority", "startDate", "status"];
export const CarePlansStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createCarePlans(input = {}) {
  const now = new Date().toISOString();
  return {
    planId: input.planId ?? null,
    patientId: input.patientId ?? null,
    providerId: input.providerId ?? null,
    goal: input.goal ?? null,
    priority: input.priority ?? null,
    startDate: input.startDate ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeCarePlans(record = {}) {
  const normalized = createCarePlans(record);
  if (typeof normalized.planId === "string") normalized.planId = normalized.planId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.goal === "string") normalized.goal = normalized.goal.trim();
  if (typeof normalized.priority === "string") normalized.priority = normalized.priority.trim();
  if (typeof normalized.startDate === "string") normalized.startDate = normalized.startDate.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateCarePlans(record = {}) {
  const errors = {};
  if (record.planId === null || record.planId === undefined || record.planId === "") errors.planId = "planId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.goal === null || record.goal === undefined || record.goal === "") errors.goal = "goal is required";
  if (record.priority === null || record.priority === undefined || record.priority === "") errors.priority = "priority is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleCarePlansRecords = [
  {
    planId: "PLANID-0001",
    patientId: "PATIENTID-0001",
    providerId: "PROVIDERID-0001",
    goal: `goal $1`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0002",
    patientId: "PATIENTID-0002",
    providerId: "PROVIDERID-0002",
    goal: `goal $2`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0003",
    patientId: "PATIENTID-0003",
    providerId: "PROVIDERID-0003",
    goal: `goal $3`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0004",
    patientId: "PATIENTID-0004",
    providerId: "PROVIDERID-0004",
    goal: `goal $4`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0005",
    patientId: "PATIENTID-0005",
    providerId: "PROVIDERID-0005",
    goal: `goal $5`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0006",
    patientId: "PATIENTID-0006",
    providerId: "PROVIDERID-0006",
    goal: `goal $6`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0007",
    patientId: "PATIENTID-0007",
    providerId: "PROVIDERID-0007",
    goal: `goal $7`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0008",
    patientId: "PATIENTID-0008",
    providerId: "PROVIDERID-0008",
    goal: `goal $8`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0009",
    patientId: "PATIENTID-0009",
    providerId: "PROVIDERID-0009",
    goal: `goal $9`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0010",
    patientId: "PATIENTID-0010",
    providerId: "PROVIDERID-0010",
    goal: `goal $10`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0011",
    patientId: "PATIENTID-0011",
    providerId: "PROVIDERID-0011",
    goal: `goal $11`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0012",
    patientId: "PATIENTID-0012",
    providerId: "PROVIDERID-0012",
    goal: `goal $12`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0013",
    patientId: "PATIENTID-0013",
    providerId: "PROVIDERID-0013",
    goal: `goal $13`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0014",
    patientId: "PATIENTID-0014",
    providerId: "PROVIDERID-0014",
    goal: `goal $14`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0015",
    patientId: "PATIENTID-0015",
    providerId: "PROVIDERID-0015",
    goal: `goal $15`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0016",
    patientId: "PATIENTID-0016",
    providerId: "PROVIDERID-0016",
    goal: `goal $16`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0017",
    patientId: "PATIENTID-0017",
    providerId: "PROVIDERID-0017",
    goal: `goal $17`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0018",
    patientId: "PATIENTID-0018",
    providerId: "PROVIDERID-0018",
    goal: `goal $18`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0019",
    patientId: "PATIENTID-0019",
    providerId: "PROVIDERID-0019",
    goal: `goal $19`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0020",
    patientId: "PATIENTID-0020",
    providerId: "PROVIDERID-0020",
    goal: `goal $20`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0021",
    patientId: "PATIENTID-0021",
    providerId: "PROVIDERID-0021",
    goal: `goal $21`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0022",
    patientId: "PATIENTID-0022",
    providerId: "PROVIDERID-0022",
    goal: `goal $22`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0023",
    patientId: "PATIENTID-0023",
    providerId: "PROVIDERID-0023",
    goal: `goal $23`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0024",
    patientId: "PATIENTID-0024",
    providerId: "PROVIDERID-0024",
    goal: `goal $24`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0025",
    patientId: "PATIENTID-0025",
    providerId: "PROVIDERID-0025",
    goal: `goal $25`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0026",
    patientId: "PATIENTID-0026",
    providerId: "PROVIDERID-0026",
    goal: `goal $26`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0027",
    patientId: "PATIENTID-0027",
    providerId: "PROVIDERID-0027",
    goal: `goal $27`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0028",
    patientId: "PATIENTID-0028",
    providerId: "PROVIDERID-0028",
    goal: `goal $28`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0029",
    patientId: "PATIENTID-0029",
    providerId: "PROVIDERID-0029",
    goal: `goal $29`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0030",
    patientId: "PATIENTID-0030",
    providerId: "PROVIDERID-0030",
    goal: `goal $30`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0031",
    patientId: "PATIENTID-0031",
    providerId: "PROVIDERID-0031",
    goal: `goal $31`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0032",
    patientId: "PATIENTID-0032",
    providerId: "PROVIDERID-0032",
    goal: `goal $32`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0033",
    patientId: "PATIENTID-0033",
    providerId: "PROVIDERID-0033",
    goal: `goal $33`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0034",
    patientId: "PATIENTID-0034",
    providerId: "PROVIDERID-0034",
    goal: `goal $34`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0035",
    patientId: "PATIENTID-0035",
    providerId: "PROVIDERID-0035",
    goal: `goal $35`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0036",
    patientId: "PATIENTID-0036",
    providerId: "PROVIDERID-0036",
    goal: `goal $36`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0037",
    patientId: "PATIENTID-0037",
    providerId: "PROVIDERID-0037",
    goal: `goal $37`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0038",
    patientId: "PATIENTID-0038",
    providerId: "PROVIDERID-0038",
    goal: `goal $38`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0039",
    patientId: "PATIENTID-0039",
    providerId: "PROVIDERID-0039",
    goal: `goal $39`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0040",
    patientId: "PATIENTID-0040",
    providerId: "PROVIDERID-0040",
    goal: `goal $40`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0041",
    patientId: "PATIENTID-0041",
    providerId: "PROVIDERID-0041",
    goal: `goal $41`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0042",
    patientId: "PATIENTID-0042",
    providerId: "PROVIDERID-0042",
    goal: `goal $42`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0043",
    patientId: "PATIENTID-0043",
    providerId: "PROVIDERID-0043",
    goal: `goal $43`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0044",
    patientId: "PATIENTID-0044",
    providerId: "PROVIDERID-0044",
    goal: `goal $44`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0045",
    patientId: "PATIENTID-0045",
    providerId: "PROVIDERID-0045",
    goal: `goal $45`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0046",
    patientId: "PATIENTID-0046",
    providerId: "PROVIDERID-0046",
    goal: `goal $46`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0047",
    patientId: "PATIENTID-0047",
    providerId: "PROVIDERID-0047",
    goal: `goal $47`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0048",
    patientId: "PATIENTID-0048",
    providerId: "PROVIDERID-0048",
    goal: `goal $48`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0049",
    patientId: "PATIENTID-0049",
    providerId: "PROVIDERID-0049",
    goal: `goal $49`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0050",
    patientId: "PATIENTID-0050",
    providerId: "PROVIDERID-0050",
    goal: `goal $50`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0051",
    patientId: "PATIENTID-0051",
    providerId: "PROVIDERID-0051",
    goal: `goal $51`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0052",
    patientId: "PATIENTID-0052",
    providerId: "PROVIDERID-0052",
    goal: `goal $52`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0053",
    patientId: "PATIENTID-0053",
    providerId: "PROVIDERID-0053",
    goal: `goal $53`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0054",
    patientId: "PATIENTID-0054",
    providerId: "PROVIDERID-0054",
    goal: `goal $54`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0055",
    patientId: "PATIENTID-0055",
    providerId: "PROVIDERID-0055",
    goal: `goal $55`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0056",
    patientId: "PATIENTID-0056",
    providerId: "PROVIDERID-0056",
    goal: `goal $56`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0057",
    patientId: "PATIENTID-0057",
    providerId: "PROVIDERID-0057",
    goal: `goal $57`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0058",
    patientId: "PATIENTID-0058",
    providerId: "PROVIDERID-0058",
    goal: `goal $58`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0059",
    patientId: "PATIENTID-0059",
    providerId: "PROVIDERID-0059",
    goal: `goal $59`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    planId: "PLANID-0060",
    patientId: "PATIENTID-0060",
    providerId: "PROVIDERID-0060",
    goal: `goal $60`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    startDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findCarePlansById(records, id) {
  return records.find(record => record.planId === id) ?? null;
}
export function filterCarePlans(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchCarePlans(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortCarePlans(records, field = "planId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateCarePlans(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeCarePlans(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateCarePlans(records, id, patch = {}) {
  return records.map(record => record.planId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeCarePlans(records, id) {
  return records.filter(record => record.planId !== id);
}
export function upsertCarePlans(records, record) {
  const existing = findCarePlansById(records, record.planId);
  return existing ? updateCarePlans(records, record.planId, record) : [...records, normalizeCarePlans(record)];
}
export function groupCarePlansBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countCarePlansBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupCarePlansBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapCarePlansToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.planId, label: String(record[labelField] ?? record.planId) }));
}
export function mergeCarePlansLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.planId === record.planId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditCarePlansChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateCarePlansCompleteness(record = {}) {
  const required = ["planId", "patientId", "providerId", "goal", "priority"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1CarePlans(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "care_plans-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2CarePlans(record = {}) {
  const score = [record.providerId, record.goal].filter(Boolean).length;
  return { rule: "care_plans-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3CarePlans(record = {}) {
  const score = [record.goal, record.priority].filter(Boolean).length;
  return { rule: "care_plans-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4CarePlans(record = {}) {
  const score = [record.priority, record.startDate].filter(Boolean).length;
  return { rule: "care_plans-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5CarePlans(record = {}) {
  const score = [record.startDate, record.status].filter(Boolean).length;
  return { rule: "care_plans-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6CarePlans(record = {}) {
  const score = [record.status, record.planId].filter(Boolean).length;
  return { rule: "care_plans-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7CarePlans(record = {}) {
  const score = [record.planId, record.patientId].filter(Boolean).length;
  return { rule: "care_plans-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8CarePlans(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "care_plans-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9CarePlans(record = {}) {
  const score = [record.providerId, record.goal].filter(Boolean).length;
  return { rule: "care_plans-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10CarePlans(record = {}) {
  const score = [record.goal, record.priority].filter(Boolean).length;
  return { rule: "care_plans-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11CarePlans(record = {}) {
  const score = [record.priority, record.startDate].filter(Boolean).length;
  return { rule: "care_plans-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12CarePlans(record = {}) {
  const score = [record.startDate, record.status].filter(Boolean).length;
  return { rule: "care_plans-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
