/** ProviderSchedule domain service for VitaCare healthcare operations. */
export const ProviderScheduleFields = ["scheduleId", "providerId", "date", "startTime", "endTime", "slotDuration", "status"];
export const ProviderScheduleStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createProviderSchedule(input = {}) {
  const now = new Date().toISOString();
  return {
    scheduleId: input.scheduleId ?? null,
    providerId: input.providerId ?? null,
    date: input.date ?? null,
    startTime: input.startTime ?? null,
    endTime: input.endTime ?? null,
    slotDuration: input.slotDuration ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeProviderSchedule(record = {}) {
  const normalized = createProviderSchedule(record);
  if (typeof normalized.scheduleId === "string") normalized.scheduleId = normalized.scheduleId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.date === "string") normalized.date = normalized.date.trim();
  if (typeof normalized.startTime === "string") normalized.startTime = normalized.startTime.trim();
  if (typeof normalized.endTime === "string") normalized.endTime = normalized.endTime.trim();
  if (typeof normalized.slotDuration === "string") normalized.slotDuration = normalized.slotDuration.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateProviderSchedule(record = {}) {
  const errors = {};
  if (record.scheduleId === null || record.scheduleId === undefined || record.scheduleId === "") errors.scheduleId = "scheduleId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.date === null || record.date === undefined || record.date === "") errors.date = "date is required";
  if (record.startTime === null || record.startTime === undefined || record.startTime === "") errors.startTime = "startTime is required";
  if (record.endTime === null || record.endTime === undefined || record.endTime === "") errors.endTime = "endTime is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleProviderScheduleRecords = [
  {
    scheduleId: "SCHEDULEID-0001",
    providerId: "PROVIDERID-0001",
    date: "2026-09-02",
    startTime: `startTime-$1`,
    endTime: `endTime-$1`,
    slotDuration: `slotDuration-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0002",
    providerId: "PROVIDERID-0002",
    date: "2026-09-03",
    startTime: `startTime-$2`,
    endTime: `endTime-$2`,
    slotDuration: `slotDuration-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0003",
    providerId: "PROVIDERID-0003",
    date: "2026-09-04",
    startTime: `startTime-$3`,
    endTime: `endTime-$3`,
    slotDuration: `slotDuration-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0004",
    providerId: "PROVIDERID-0004",
    date: "2026-09-05",
    startTime: `startTime-$4`,
    endTime: `endTime-$4`,
    slotDuration: `slotDuration-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0005",
    providerId: "PROVIDERID-0005",
    date: "2026-09-06",
    startTime: `startTime-$5`,
    endTime: `endTime-$5`,
    slotDuration: `slotDuration-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0006",
    providerId: "PROVIDERID-0006",
    date: "2026-09-07",
    startTime: `startTime-$6`,
    endTime: `endTime-$6`,
    slotDuration: `slotDuration-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0007",
    providerId: "PROVIDERID-0007",
    date: "2026-09-08",
    startTime: `startTime-$7`,
    endTime: `endTime-$7`,
    slotDuration: `slotDuration-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0008",
    providerId: "PROVIDERID-0008",
    date: "2026-09-09",
    startTime: `startTime-$8`,
    endTime: `endTime-$8`,
    slotDuration: `slotDuration-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0009",
    providerId: "PROVIDERID-0009",
    date: "2026-09-10",
    startTime: `startTime-$9`,
    endTime: `endTime-$9`,
    slotDuration: `slotDuration-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0010",
    providerId: "PROVIDERID-0010",
    date: "2026-09-11",
    startTime: `startTime-$10`,
    endTime: `endTime-$10`,
    slotDuration: `slotDuration-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0011",
    providerId: "PROVIDERID-0011",
    date: "2026-09-12",
    startTime: `startTime-$11`,
    endTime: `endTime-$11`,
    slotDuration: `slotDuration-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0012",
    providerId: "PROVIDERID-0012",
    date: "2026-09-13",
    startTime: `startTime-$12`,
    endTime: `endTime-$12`,
    slotDuration: `slotDuration-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0013",
    providerId: "PROVIDERID-0013",
    date: "2026-09-14",
    startTime: `startTime-$13`,
    endTime: `endTime-$13`,
    slotDuration: `slotDuration-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0014",
    providerId: "PROVIDERID-0014",
    date: "2026-09-15",
    startTime: `startTime-$14`,
    endTime: `endTime-$14`,
    slotDuration: `slotDuration-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0015",
    providerId: "PROVIDERID-0015",
    date: "2026-09-16",
    startTime: `startTime-$15`,
    endTime: `endTime-$15`,
    slotDuration: `slotDuration-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0016",
    providerId: "PROVIDERID-0016",
    date: "2026-09-17",
    startTime: `startTime-$16`,
    endTime: `endTime-$16`,
    slotDuration: `slotDuration-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0017",
    providerId: "PROVIDERID-0017",
    date: "2026-09-18",
    startTime: `startTime-$17`,
    endTime: `endTime-$17`,
    slotDuration: `slotDuration-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0018",
    providerId: "PROVIDERID-0018",
    date: "2026-09-19",
    startTime: `startTime-$18`,
    endTime: `endTime-$18`,
    slotDuration: `slotDuration-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0019",
    providerId: "PROVIDERID-0019",
    date: "2026-09-20",
    startTime: `startTime-$19`,
    endTime: `endTime-$19`,
    slotDuration: `slotDuration-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0020",
    providerId: "PROVIDERID-0020",
    date: "2026-09-21",
    startTime: `startTime-$20`,
    endTime: `endTime-$20`,
    slotDuration: `slotDuration-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0021",
    providerId: "PROVIDERID-0021",
    date: "2026-09-22",
    startTime: `startTime-$21`,
    endTime: `endTime-$21`,
    slotDuration: `slotDuration-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0022",
    providerId: "PROVIDERID-0022",
    date: "2026-09-23",
    startTime: `startTime-$22`,
    endTime: `endTime-$22`,
    slotDuration: `slotDuration-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0023",
    providerId: "PROVIDERID-0023",
    date: "2026-09-24",
    startTime: `startTime-$23`,
    endTime: `endTime-$23`,
    slotDuration: `slotDuration-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0024",
    providerId: "PROVIDERID-0024",
    date: "2026-09-25",
    startTime: `startTime-$24`,
    endTime: `endTime-$24`,
    slotDuration: `slotDuration-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0025",
    providerId: "PROVIDERID-0025",
    date: "2026-09-26",
    startTime: `startTime-$25`,
    endTime: `endTime-$25`,
    slotDuration: `slotDuration-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0026",
    providerId: "PROVIDERID-0026",
    date: "2026-09-27",
    startTime: `startTime-$26`,
    endTime: `endTime-$26`,
    slotDuration: `slotDuration-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0027",
    providerId: "PROVIDERID-0027",
    date: "2026-09-28",
    startTime: `startTime-$27`,
    endTime: `endTime-$27`,
    slotDuration: `slotDuration-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0028",
    providerId: "PROVIDERID-0028",
    date: "2026-09-01",
    startTime: `startTime-$28`,
    endTime: `endTime-$28`,
    slotDuration: `slotDuration-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0029",
    providerId: "PROVIDERID-0029",
    date: "2026-09-02",
    startTime: `startTime-$29`,
    endTime: `endTime-$29`,
    slotDuration: `slotDuration-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0030",
    providerId: "PROVIDERID-0030",
    date: "2026-09-03",
    startTime: `startTime-$30`,
    endTime: `endTime-$30`,
    slotDuration: `slotDuration-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0031",
    providerId: "PROVIDERID-0031",
    date: "2026-09-04",
    startTime: `startTime-$31`,
    endTime: `endTime-$31`,
    slotDuration: `slotDuration-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0032",
    providerId: "PROVIDERID-0032",
    date: "2026-09-05",
    startTime: `startTime-$32`,
    endTime: `endTime-$32`,
    slotDuration: `slotDuration-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0033",
    providerId: "PROVIDERID-0033",
    date: "2026-09-06",
    startTime: `startTime-$33`,
    endTime: `endTime-$33`,
    slotDuration: `slotDuration-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0034",
    providerId: "PROVIDERID-0034",
    date: "2026-09-07",
    startTime: `startTime-$34`,
    endTime: `endTime-$34`,
    slotDuration: `slotDuration-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0035",
    providerId: "PROVIDERID-0035",
    date: "2026-09-08",
    startTime: `startTime-$35`,
    endTime: `endTime-$35`,
    slotDuration: `slotDuration-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0036",
    providerId: "PROVIDERID-0036",
    date: "2026-09-09",
    startTime: `startTime-$36`,
    endTime: `endTime-$36`,
    slotDuration: `slotDuration-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0037",
    providerId: "PROVIDERID-0037",
    date: "2026-09-10",
    startTime: `startTime-$37`,
    endTime: `endTime-$37`,
    slotDuration: `slotDuration-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0038",
    providerId: "PROVIDERID-0038",
    date: "2026-09-11",
    startTime: `startTime-$38`,
    endTime: `endTime-$38`,
    slotDuration: `slotDuration-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0039",
    providerId: "PROVIDERID-0039",
    date: "2026-09-12",
    startTime: `startTime-$39`,
    endTime: `endTime-$39`,
    slotDuration: `slotDuration-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0040",
    providerId: "PROVIDERID-0040",
    date: "2026-09-13",
    startTime: `startTime-$40`,
    endTime: `endTime-$40`,
    slotDuration: `slotDuration-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0041",
    providerId: "PROVIDERID-0041",
    date: "2026-09-14",
    startTime: `startTime-$41`,
    endTime: `endTime-$41`,
    slotDuration: `slotDuration-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0042",
    providerId: "PROVIDERID-0042",
    date: "2026-09-15",
    startTime: `startTime-$42`,
    endTime: `endTime-$42`,
    slotDuration: `slotDuration-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0043",
    providerId: "PROVIDERID-0043",
    date: "2026-09-16",
    startTime: `startTime-$43`,
    endTime: `endTime-$43`,
    slotDuration: `slotDuration-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0044",
    providerId: "PROVIDERID-0044",
    date: "2026-09-17",
    startTime: `startTime-$44`,
    endTime: `endTime-$44`,
    slotDuration: `slotDuration-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0045",
    providerId: "PROVIDERID-0045",
    date: "2026-09-18",
    startTime: `startTime-$45`,
    endTime: `endTime-$45`,
    slotDuration: `slotDuration-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0046",
    providerId: "PROVIDERID-0046",
    date: "2026-09-19",
    startTime: `startTime-$46`,
    endTime: `endTime-$46`,
    slotDuration: `slotDuration-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0047",
    providerId: "PROVIDERID-0047",
    date: "2026-09-20",
    startTime: `startTime-$47`,
    endTime: `endTime-$47`,
    slotDuration: `slotDuration-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0048",
    providerId: "PROVIDERID-0048",
    date: "2026-09-21",
    startTime: `startTime-$48`,
    endTime: `endTime-$48`,
    slotDuration: `slotDuration-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0049",
    providerId: "PROVIDERID-0049",
    date: "2026-09-22",
    startTime: `startTime-$49`,
    endTime: `endTime-$49`,
    slotDuration: `slotDuration-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0050",
    providerId: "PROVIDERID-0050",
    date: "2026-09-23",
    startTime: `startTime-$50`,
    endTime: `endTime-$50`,
    slotDuration: `slotDuration-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0051",
    providerId: "PROVIDERID-0051",
    date: "2026-09-24",
    startTime: `startTime-$51`,
    endTime: `endTime-$51`,
    slotDuration: `slotDuration-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0052",
    providerId: "PROVIDERID-0052",
    date: "2026-09-25",
    startTime: `startTime-$52`,
    endTime: `endTime-$52`,
    slotDuration: `slotDuration-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0053",
    providerId: "PROVIDERID-0053",
    date: "2026-09-26",
    startTime: `startTime-$53`,
    endTime: `endTime-$53`,
    slotDuration: `slotDuration-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0054",
    providerId: "PROVIDERID-0054",
    date: "2026-09-27",
    startTime: `startTime-$54`,
    endTime: `endTime-$54`,
    slotDuration: `slotDuration-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0055",
    providerId: "PROVIDERID-0055",
    date: "2026-09-28",
    startTime: `startTime-$55`,
    endTime: `endTime-$55`,
    slotDuration: `slotDuration-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0056",
    providerId: "PROVIDERID-0056",
    date: "2026-09-01",
    startTime: `startTime-$56`,
    endTime: `endTime-$56`,
    slotDuration: `slotDuration-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0057",
    providerId: "PROVIDERID-0057",
    date: "2026-09-02",
    startTime: `startTime-$57`,
    endTime: `endTime-$57`,
    slotDuration: `slotDuration-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0058",
    providerId: "PROVIDERID-0058",
    date: "2026-09-03",
    startTime: `startTime-$58`,
    endTime: `endTime-$58`,
    slotDuration: `slotDuration-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0059",
    providerId: "PROVIDERID-0059",
    date: "2026-09-04",
    startTime: `startTime-$59`,
    endTime: `endTime-$59`,
    slotDuration: `slotDuration-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    scheduleId: "SCHEDULEID-0060",
    providerId: "PROVIDERID-0060",
    date: "2026-09-05",
    startTime: `startTime-$60`,
    endTime: `endTime-$60`,
    slotDuration: `slotDuration-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findProviderScheduleById(records, id) {
  return records.find(record => record.scheduleId === id) ?? null;
}
export function filterProviderSchedule(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchProviderSchedule(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortProviderSchedule(records, field = "scheduleId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateProviderSchedule(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeProviderSchedule(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateProviderSchedule(records, id, patch = {}) {
  return records.map(record => record.scheduleId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeProviderSchedule(records, id) {
  return records.filter(record => record.scheduleId !== id);
}
export function upsertProviderSchedule(records, record) {
  const existing = findProviderScheduleById(records, record.scheduleId);
  return existing ? updateProviderSchedule(records, record.scheduleId, record) : [...records, normalizeProviderSchedule(record)];
}
export function groupProviderScheduleBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countProviderScheduleBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupProviderScheduleBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapProviderScheduleToOptions(records, labelField = "providerId") {
  return records.map(record => ({ value: record.scheduleId, label: String(record[labelField] ?? record.scheduleId) }));
}
export function mergeProviderScheduleLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.scheduleId === record.scheduleId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditProviderScheduleChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateProviderScheduleCompleteness(record = {}) {
  const required = ["scheduleId", "providerId", "date", "startTime", "endTime"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1ProviderSchedule(record = {}) {
  const score = [record.providerId, record.date].filter(Boolean).length;
  return { rule: "provider_schedule-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2ProviderSchedule(record = {}) {
  const score = [record.date, record.startTime].filter(Boolean).length;
  return { rule: "provider_schedule-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3ProviderSchedule(record = {}) {
  const score = [record.startTime, record.endTime].filter(Boolean).length;
  return { rule: "provider_schedule-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4ProviderSchedule(record = {}) {
  const score = [record.endTime, record.slotDuration].filter(Boolean).length;
  return { rule: "provider_schedule-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5ProviderSchedule(record = {}) {
  const score = [record.slotDuration, record.status].filter(Boolean).length;
  return { rule: "provider_schedule-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6ProviderSchedule(record = {}) {
  const score = [record.status, record.scheduleId].filter(Boolean).length;
  return { rule: "provider_schedule-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7ProviderSchedule(record = {}) {
  const score = [record.scheduleId, record.providerId].filter(Boolean).length;
  return { rule: "provider_schedule-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8ProviderSchedule(record = {}) {
  const score = [record.providerId, record.date].filter(Boolean).length;
  return { rule: "provider_schedule-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9ProviderSchedule(record = {}) {
  const score = [record.date, record.startTime].filter(Boolean).length;
  return { rule: "provider_schedule-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10ProviderSchedule(record = {}) {
  const score = [record.startTime, record.endTime].filter(Boolean).length;
  return { rule: "provider_schedule-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11ProviderSchedule(record = {}) {
  const score = [record.endTime, record.slotDuration].filter(Boolean).length;
  return { rule: "provider_schedule-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12ProviderSchedule(record = {}) {
  const score = [record.slotDuration, record.status].filter(Boolean).length;
  return { rule: "provider_schedule-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
