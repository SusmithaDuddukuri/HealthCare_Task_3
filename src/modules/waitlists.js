/** Waitlists domain service for VitaCare healthcare operations. */
export const WaitlistsFields = ["waitlistId", "patientId", "service", "priority", "requestedAt", "preferredDate", "status"];
export const WaitlistsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createWaitlists(input = {}) {
  const now = new Date().toISOString();
  return {
    waitlistId: input.waitlistId ?? null,
    patientId: input.patientId ?? null,
    service: input.service ?? null,
    priority: input.priority ?? null,
    requestedAt: input.requestedAt ?? null,
    preferredDate: input.preferredDate ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeWaitlists(record = {}) {
  const normalized = createWaitlists(record);
  if (typeof normalized.waitlistId === "string") normalized.waitlistId = normalized.waitlistId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.service === "string") normalized.service = normalized.service.trim();
  if (typeof normalized.priority === "string") normalized.priority = normalized.priority.trim();
  if (typeof normalized.requestedAt === "string") normalized.requestedAt = normalized.requestedAt.trim();
  if (typeof normalized.preferredDate === "string") normalized.preferredDate = normalized.preferredDate.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateWaitlists(record = {}) {
  const errors = {};
  if (record.waitlistId === null || record.waitlistId === undefined || record.waitlistId === "") errors.waitlistId = "waitlistId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.service === null || record.service === undefined || record.service === "") errors.service = "service is required";
  if (record.priority === null || record.priority === undefined || record.priority === "") errors.priority = "priority is required";
  if (record.requestedAt === null || record.requestedAt === undefined || record.requestedAt === "") errors.requestedAt = "requestedAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleWaitlistsRecords = [
  {
    waitlistId: "WAITLISTID-0001",
    patientId: "PATIENTID-0001",
    service: `service $1`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-02",
    preferredDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0002",
    patientId: "PATIENTID-0002",
    service: `service $2`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-03",
    preferredDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0003",
    patientId: "PATIENTID-0003",
    service: `service $3`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-04",
    preferredDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0004",
    patientId: "PATIENTID-0004",
    service: `service $4`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-05",
    preferredDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0005",
    patientId: "PATIENTID-0005",
    service: `service $5`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-06",
    preferredDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0006",
    patientId: "PATIENTID-0006",
    service: `service $6`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-07",
    preferredDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0007",
    patientId: "PATIENTID-0007",
    service: `service $7`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-08",
    preferredDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0008",
    patientId: "PATIENTID-0008",
    service: `service $8`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-09",
    preferredDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0009",
    patientId: "PATIENTID-0009",
    service: `service $9`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-10",
    preferredDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0010",
    patientId: "PATIENTID-0010",
    service: `service $10`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-11",
    preferredDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0011",
    patientId: "PATIENTID-0011",
    service: `service $11`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-12",
    preferredDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0012",
    patientId: "PATIENTID-0012",
    service: `service $12`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-13",
    preferredDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0013",
    patientId: "PATIENTID-0013",
    service: `service $13`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-14",
    preferredDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0014",
    patientId: "PATIENTID-0014",
    service: `service $14`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-15",
    preferredDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0015",
    patientId: "PATIENTID-0015",
    service: `service $15`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-16",
    preferredDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0016",
    patientId: "PATIENTID-0016",
    service: `service $16`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-17",
    preferredDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0017",
    patientId: "PATIENTID-0017",
    service: `service $17`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-18",
    preferredDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0018",
    patientId: "PATIENTID-0018",
    service: `service $18`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-19",
    preferredDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0019",
    patientId: "PATIENTID-0019",
    service: `service $19`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-20",
    preferredDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0020",
    patientId: "PATIENTID-0020",
    service: `service $20`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-21",
    preferredDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0021",
    patientId: "PATIENTID-0021",
    service: `service $21`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-22",
    preferredDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0022",
    patientId: "PATIENTID-0022",
    service: `service $22`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-23",
    preferredDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0023",
    patientId: "PATIENTID-0023",
    service: `service $23`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-24",
    preferredDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0024",
    patientId: "PATIENTID-0024",
    service: `service $24`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-25",
    preferredDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0025",
    patientId: "PATIENTID-0025",
    service: `service $25`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-26",
    preferredDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0026",
    patientId: "PATIENTID-0026",
    service: `service $26`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-27",
    preferredDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0027",
    patientId: "PATIENTID-0027",
    service: `service $27`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-28",
    preferredDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0028",
    patientId: "PATIENTID-0028",
    service: `service $28`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-01",
    preferredDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0029",
    patientId: "PATIENTID-0029",
    service: `service $29`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-02",
    preferredDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0030",
    patientId: "PATIENTID-0030",
    service: `service $30`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-03",
    preferredDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0031",
    patientId: "PATIENTID-0031",
    service: `service $31`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-04",
    preferredDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0032",
    patientId: "PATIENTID-0032",
    service: `service $32`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-05",
    preferredDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0033",
    patientId: "PATIENTID-0033",
    service: `service $33`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-06",
    preferredDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0034",
    patientId: "PATIENTID-0034",
    service: `service $34`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-07",
    preferredDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0035",
    patientId: "PATIENTID-0035",
    service: `service $35`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-08",
    preferredDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0036",
    patientId: "PATIENTID-0036",
    service: `service $36`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-09",
    preferredDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0037",
    patientId: "PATIENTID-0037",
    service: `service $37`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-10",
    preferredDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0038",
    patientId: "PATIENTID-0038",
    service: `service $38`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-11",
    preferredDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0039",
    patientId: "PATIENTID-0039",
    service: `service $39`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-12",
    preferredDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0040",
    patientId: "PATIENTID-0040",
    service: `service $40`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-13",
    preferredDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0041",
    patientId: "PATIENTID-0041",
    service: `service $41`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-14",
    preferredDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0042",
    patientId: "PATIENTID-0042",
    service: `service $42`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-15",
    preferredDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0043",
    patientId: "PATIENTID-0043",
    service: `service $43`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-16",
    preferredDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0044",
    patientId: "PATIENTID-0044",
    service: `service $44`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-17",
    preferredDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0045",
    patientId: "PATIENTID-0045",
    service: `service $45`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-18",
    preferredDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0046",
    patientId: "PATIENTID-0046",
    service: `service $46`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-19",
    preferredDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0047",
    patientId: "PATIENTID-0047",
    service: `service $47`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-20",
    preferredDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0048",
    patientId: "PATIENTID-0048",
    service: `service $48`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-21",
    preferredDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0049",
    patientId: "PATIENTID-0049",
    service: `service $49`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-22",
    preferredDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0050",
    patientId: "PATIENTID-0050",
    service: `service $50`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-23",
    preferredDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0051",
    patientId: "PATIENTID-0051",
    service: `service $51`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-24",
    preferredDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0052",
    patientId: "PATIENTID-0052",
    service: `service $52`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-25",
    preferredDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0053",
    patientId: "PATIENTID-0053",
    service: `service $53`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-26",
    preferredDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0054",
    patientId: "PATIENTID-0054",
    service: `service $54`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-27",
    preferredDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0055",
    patientId: "PATIENTID-0055",
    service: `service $55`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-28",
    preferredDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0056",
    patientId: "PATIENTID-0056",
    service: `service $56`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-01",
    preferredDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0057",
    patientId: "PATIENTID-0057",
    service: `service $57`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-02",
    preferredDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0058",
    patientId: "PATIENTID-0058",
    service: `service $58`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-03",
    preferredDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0059",
    patientId: "PATIENTID-0059",
    service: `service $59`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-04",
    preferredDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    waitlistId: "WAITLISTID-0060",
    patientId: "PATIENTID-0060",
    service: `service $60`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    requestedAt: "2026-09-05",
    preferredDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findWaitlistsById(records, id) {
  return records.find(record => record.waitlistId === id) ?? null;
}
export function filterWaitlists(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchWaitlists(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortWaitlists(records, field = "waitlistId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateWaitlists(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeWaitlists(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateWaitlists(records, id, patch = {}) {
  return records.map(record => record.waitlistId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeWaitlists(records, id) {
  return records.filter(record => record.waitlistId !== id);
}
export function upsertWaitlists(records, record) {
  const existing = findWaitlistsById(records, record.waitlistId);
  return existing ? updateWaitlists(records, record.waitlistId, record) : [...records, normalizeWaitlists(record)];
}
export function groupWaitlistsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countWaitlistsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupWaitlistsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapWaitlistsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.waitlistId, label: String(record[labelField] ?? record.waitlistId) }));
}
export function mergeWaitlistsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.waitlistId === record.waitlistId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditWaitlistsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateWaitlistsCompleteness(record = {}) {
  const required = ["waitlistId", "patientId", "service", "priority", "requestedAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Waitlists(record = {}) {
  const score = [record.patientId, record.service].filter(Boolean).length;
  return { rule: "waitlists-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Waitlists(record = {}) {
  const score = [record.service, record.priority].filter(Boolean).length;
  return { rule: "waitlists-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Waitlists(record = {}) {
  const score = [record.priority, record.requestedAt].filter(Boolean).length;
  return { rule: "waitlists-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Waitlists(record = {}) {
  const score = [record.requestedAt, record.preferredDate].filter(Boolean).length;
  return { rule: "waitlists-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Waitlists(record = {}) {
  const score = [record.preferredDate, record.status].filter(Boolean).length;
  return { rule: "waitlists-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Waitlists(record = {}) {
  const score = [record.status, record.waitlistId].filter(Boolean).length;
  return { rule: "waitlists-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Waitlists(record = {}) {
  const score = [record.waitlistId, record.patientId].filter(Boolean).length;
  return { rule: "waitlists-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Waitlists(record = {}) {
  const score = [record.patientId, record.service].filter(Boolean).length;
  return { rule: "waitlists-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Waitlists(record = {}) {
  const score = [record.service, record.priority].filter(Boolean).length;
  return { rule: "waitlists-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Waitlists(record = {}) {
  const score = [record.priority, record.requestedAt].filter(Boolean).length;
  return { rule: "waitlists-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Waitlists(record = {}) {
  const score = [record.requestedAt, record.preferredDate].filter(Boolean).length;
  return { rule: "waitlists-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Waitlists(record = {}) {
  const score = [record.preferredDate, record.status].filter(Boolean).length;
  return { rule: "waitlists-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
