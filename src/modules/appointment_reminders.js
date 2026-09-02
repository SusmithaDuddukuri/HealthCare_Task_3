/** AppointmentReminders domain service for VitaCare healthcare operations. */
export const AppointmentRemindersFields = ["reminderId", "appointmentId", "channel", "scheduledAt", "sentAt", "attempts", "status"];
export const AppointmentRemindersStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createAppointmentReminders(input = {}) {
  const now = new Date().toISOString();
  return {
    reminderId: input.reminderId ?? null,
    appointmentId: input.appointmentId ?? null,
    channel: input.channel ?? null,
    scheduledAt: input.scheduledAt ?? null,
    sentAt: input.sentAt ?? null,
    attempts: input.attempts ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeAppointmentReminders(record = {}) {
  const normalized = createAppointmentReminders(record);
  if (typeof normalized.reminderId === "string") normalized.reminderId = normalized.reminderId.trim();
  if (typeof normalized.appointmentId === "string") normalized.appointmentId = normalized.appointmentId.trim();
  if (typeof normalized.channel === "string") normalized.channel = normalized.channel.trim();
  if (typeof normalized.scheduledAt === "string") normalized.scheduledAt = normalized.scheduledAt.trim();
  if (typeof normalized.sentAt === "string") normalized.sentAt = normalized.sentAt.trim();
  if (typeof normalized.attempts === "string") normalized.attempts = normalized.attempts.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateAppointmentReminders(record = {}) {
  const errors = {};
  if (record.reminderId === null || record.reminderId === undefined || record.reminderId === "") errors.reminderId = "reminderId is required";
  if (record.appointmentId === null || record.appointmentId === undefined || record.appointmentId === "") errors.appointmentId = "appointmentId is required";
  if (record.channel === null || record.channel === undefined || record.channel === "") errors.channel = "channel is required";
  if (record.scheduledAt === null || record.scheduledAt === undefined || record.scheduledAt === "") errors.scheduledAt = "scheduledAt is required";
  if (record.sentAt === null || record.sentAt === undefined || record.sentAt === "") errors.sentAt = "sentAt is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleAppointmentRemindersRecords = [
  {
    reminderId: "REMINDERID-0001",
    appointmentId: "APPOINTMENTID-0001",
    channel: `channel-$1`,
    scheduledAt: "2026-09-02",
    sentAt: "2026-09-02",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0002",
    appointmentId: "APPOINTMENTID-0002",
    channel: `channel-$2`,
    scheduledAt: "2026-09-03",
    sentAt: "2026-09-03",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0003",
    appointmentId: "APPOINTMENTID-0003",
    channel: `channel-$3`,
    scheduledAt: "2026-09-04",
    sentAt: "2026-09-04",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0004",
    appointmentId: "APPOINTMENTID-0004",
    channel: `channel-$4`,
    scheduledAt: "2026-09-05",
    sentAt: "2026-09-05",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0005",
    appointmentId: "APPOINTMENTID-0005",
    channel: `channel-$5`,
    scheduledAt: "2026-09-06",
    sentAt: "2026-09-06",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0006",
    appointmentId: "APPOINTMENTID-0006",
    channel: `channel-$6`,
    scheduledAt: "2026-09-07",
    sentAt: "2026-09-07",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0007",
    appointmentId: "APPOINTMENTID-0007",
    channel: `channel-$7`,
    scheduledAt: "2026-09-08",
    sentAt: "2026-09-08",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0008",
    appointmentId: "APPOINTMENTID-0008",
    channel: `channel-$8`,
    scheduledAt: "2026-09-09",
    sentAt: "2026-09-09",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0009",
    appointmentId: "APPOINTMENTID-0009",
    channel: `channel-$9`,
    scheduledAt: "2026-09-10",
    sentAt: "2026-09-10",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0010",
    appointmentId: "APPOINTMENTID-0010",
    channel: `channel-$10`,
    scheduledAt: "2026-09-11",
    sentAt: "2026-09-11",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0011",
    appointmentId: "APPOINTMENTID-0011",
    channel: `channel-$11`,
    scheduledAt: "2026-09-12",
    sentAt: "2026-09-12",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0012",
    appointmentId: "APPOINTMENTID-0012",
    channel: `channel-$12`,
    scheduledAt: "2026-09-13",
    sentAt: "2026-09-13",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0013",
    appointmentId: "APPOINTMENTID-0013",
    channel: `channel-$13`,
    scheduledAt: "2026-09-14",
    sentAt: "2026-09-14",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0014",
    appointmentId: "APPOINTMENTID-0014",
    channel: `channel-$14`,
    scheduledAt: "2026-09-15",
    sentAt: "2026-09-15",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0015",
    appointmentId: "APPOINTMENTID-0015",
    channel: `channel-$15`,
    scheduledAt: "2026-09-16",
    sentAt: "2026-09-16",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0016",
    appointmentId: "APPOINTMENTID-0016",
    channel: `channel-$16`,
    scheduledAt: "2026-09-17",
    sentAt: "2026-09-17",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0017",
    appointmentId: "APPOINTMENTID-0017",
    channel: `channel-$17`,
    scheduledAt: "2026-09-18",
    sentAt: "2026-09-18",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0018",
    appointmentId: "APPOINTMENTID-0018",
    channel: `channel-$18`,
    scheduledAt: "2026-09-19",
    sentAt: "2026-09-19",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0019",
    appointmentId: "APPOINTMENTID-0019",
    channel: `channel-$19`,
    scheduledAt: "2026-09-20",
    sentAt: "2026-09-20",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0020",
    appointmentId: "APPOINTMENTID-0020",
    channel: `channel-$20`,
    scheduledAt: "2026-09-21",
    sentAt: "2026-09-21",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0021",
    appointmentId: "APPOINTMENTID-0021",
    channel: `channel-$21`,
    scheduledAt: "2026-09-22",
    sentAt: "2026-09-22",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0022",
    appointmentId: "APPOINTMENTID-0022",
    channel: `channel-$22`,
    scheduledAt: "2026-09-23",
    sentAt: "2026-09-23",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0023",
    appointmentId: "APPOINTMENTID-0023",
    channel: `channel-$23`,
    scheduledAt: "2026-09-24",
    sentAt: "2026-09-24",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0024",
    appointmentId: "APPOINTMENTID-0024",
    channel: `channel-$24`,
    scheduledAt: "2026-09-25",
    sentAt: "2026-09-25",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0025",
    appointmentId: "APPOINTMENTID-0025",
    channel: `channel-$25`,
    scheduledAt: "2026-09-26",
    sentAt: "2026-09-26",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0026",
    appointmentId: "APPOINTMENTID-0026",
    channel: `channel-$26`,
    scheduledAt: "2026-09-27",
    sentAt: "2026-09-27",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0027",
    appointmentId: "APPOINTMENTID-0027",
    channel: `channel-$27`,
    scheduledAt: "2026-09-28",
    sentAt: "2026-09-28",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0028",
    appointmentId: "APPOINTMENTID-0028",
    channel: `channel-$28`,
    scheduledAt: "2026-09-01",
    sentAt: "2026-09-01",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0029",
    appointmentId: "APPOINTMENTID-0029",
    channel: `channel-$29`,
    scheduledAt: "2026-09-02",
    sentAt: "2026-09-02",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0030",
    appointmentId: "APPOINTMENTID-0030",
    channel: `channel-$30`,
    scheduledAt: "2026-09-03",
    sentAt: "2026-09-03",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0031",
    appointmentId: "APPOINTMENTID-0031",
    channel: `channel-$31`,
    scheduledAt: "2026-09-04",
    sentAt: "2026-09-04",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0032",
    appointmentId: "APPOINTMENTID-0032",
    channel: `channel-$32`,
    scheduledAt: "2026-09-05",
    sentAt: "2026-09-05",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0033",
    appointmentId: "APPOINTMENTID-0033",
    channel: `channel-$33`,
    scheduledAt: "2026-09-06",
    sentAt: "2026-09-06",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0034",
    appointmentId: "APPOINTMENTID-0034",
    channel: `channel-$34`,
    scheduledAt: "2026-09-07",
    sentAt: "2026-09-07",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0035",
    appointmentId: "APPOINTMENTID-0035",
    channel: `channel-$35`,
    scheduledAt: "2026-09-08",
    sentAt: "2026-09-08",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0036",
    appointmentId: "APPOINTMENTID-0036",
    channel: `channel-$36`,
    scheduledAt: "2026-09-09",
    sentAt: "2026-09-09",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0037",
    appointmentId: "APPOINTMENTID-0037",
    channel: `channel-$37`,
    scheduledAt: "2026-09-10",
    sentAt: "2026-09-10",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0038",
    appointmentId: "APPOINTMENTID-0038",
    channel: `channel-$38`,
    scheduledAt: "2026-09-11",
    sentAt: "2026-09-11",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0039",
    appointmentId: "APPOINTMENTID-0039",
    channel: `channel-$39`,
    scheduledAt: "2026-09-12",
    sentAt: "2026-09-12",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0040",
    appointmentId: "APPOINTMENTID-0040",
    channel: `channel-$40`,
    scheduledAt: "2026-09-13",
    sentAt: "2026-09-13",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0041",
    appointmentId: "APPOINTMENTID-0041",
    channel: `channel-$41`,
    scheduledAt: "2026-09-14",
    sentAt: "2026-09-14",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0042",
    appointmentId: "APPOINTMENTID-0042",
    channel: `channel-$42`,
    scheduledAt: "2026-09-15",
    sentAt: "2026-09-15",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0043",
    appointmentId: "APPOINTMENTID-0043",
    channel: `channel-$43`,
    scheduledAt: "2026-09-16",
    sentAt: "2026-09-16",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0044",
    appointmentId: "APPOINTMENTID-0044",
    channel: `channel-$44`,
    scheduledAt: "2026-09-17",
    sentAt: "2026-09-17",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0045",
    appointmentId: "APPOINTMENTID-0045",
    channel: `channel-$45`,
    scheduledAt: "2026-09-18",
    sentAt: "2026-09-18",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0046",
    appointmentId: "APPOINTMENTID-0046",
    channel: `channel-$46`,
    scheduledAt: "2026-09-19",
    sentAt: "2026-09-19",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0047",
    appointmentId: "APPOINTMENTID-0047",
    channel: `channel-$47`,
    scheduledAt: "2026-09-20",
    sentAt: "2026-09-20",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0048",
    appointmentId: "APPOINTMENTID-0048",
    channel: `channel-$48`,
    scheduledAt: "2026-09-21",
    sentAt: "2026-09-21",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0049",
    appointmentId: "APPOINTMENTID-0049",
    channel: `channel-$49`,
    scheduledAt: "2026-09-22",
    sentAt: "2026-09-22",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0050",
    appointmentId: "APPOINTMENTID-0050",
    channel: `channel-$50`,
    scheduledAt: "2026-09-23",
    sentAt: "2026-09-23",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0051",
    appointmentId: "APPOINTMENTID-0051",
    channel: `channel-$51`,
    scheduledAt: "2026-09-24",
    sentAt: "2026-09-24",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0052",
    appointmentId: "APPOINTMENTID-0052",
    channel: `channel-$52`,
    scheduledAt: "2026-09-25",
    sentAt: "2026-09-25",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0053",
    appointmentId: "APPOINTMENTID-0053",
    channel: `channel-$53`,
    scheduledAt: "2026-09-26",
    sentAt: "2026-09-26",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0054",
    appointmentId: "APPOINTMENTID-0054",
    channel: `channel-$54`,
    scheduledAt: "2026-09-27",
    sentAt: "2026-09-27",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0055",
    appointmentId: "APPOINTMENTID-0055",
    channel: `channel-$55`,
    scheduledAt: "2026-09-28",
    sentAt: "2026-09-28",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0056",
    appointmentId: "APPOINTMENTID-0056",
    channel: `channel-$56`,
    scheduledAt: "2026-09-01",
    sentAt: "2026-09-01",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0057",
    appointmentId: "APPOINTMENTID-0057",
    channel: `channel-$57`,
    scheduledAt: "2026-09-02",
    sentAt: "2026-09-02",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0058",
    appointmentId: "APPOINTMENTID-0058",
    channel: `channel-$58`,
    scheduledAt: "2026-09-03",
    sentAt: "2026-09-03",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0059",
    appointmentId: "APPOINTMENTID-0059",
    channel: `channel-$59`,
    scheduledAt: "2026-09-04",
    sentAt: "2026-09-04",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    reminderId: "REMINDERID-0060",
    appointmentId: "APPOINTMENTID-0060",
    channel: `channel-$60`,
    scheduledAt: "2026-09-05",
    sentAt: "2026-09-05",
    attempts: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findAppointmentRemindersById(records, id) {
  return records.find(record => record.reminderId === id) ?? null;
}
export function filterAppointmentReminders(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchAppointmentReminders(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortAppointmentReminders(records, field = "reminderId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateAppointmentReminders(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeAppointmentReminders(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateAppointmentReminders(records, id, patch = {}) {
  return records.map(record => record.reminderId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeAppointmentReminders(records, id) {
  return records.filter(record => record.reminderId !== id);
}
export function upsertAppointmentReminders(records, record) {
  const existing = findAppointmentRemindersById(records, record.reminderId);
  return existing ? updateAppointmentReminders(records, record.reminderId, record) : [...records, normalizeAppointmentReminders(record)];
}
export function groupAppointmentRemindersBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countAppointmentRemindersBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupAppointmentRemindersBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapAppointmentRemindersToOptions(records, labelField = "appointmentId") {
  return records.map(record => ({ value: record.reminderId, label: String(record[labelField] ?? record.reminderId) }));
}
export function mergeAppointmentRemindersLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.reminderId === record.reminderId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditAppointmentRemindersChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateAppointmentRemindersCompleteness(record = {}) {
  const required = ["reminderId", "appointmentId", "channel", "scheduledAt", "sentAt"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1AppointmentReminders(record = {}) {
  const score = [record.appointmentId, record.channel].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2AppointmentReminders(record = {}) {
  const score = [record.channel, record.scheduledAt].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3AppointmentReminders(record = {}) {
  const score = [record.scheduledAt, record.sentAt].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4AppointmentReminders(record = {}) {
  const score = [record.sentAt, record.attempts].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5AppointmentReminders(record = {}) {
  const score = [record.attempts, record.status].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6AppointmentReminders(record = {}) {
  const score = [record.status, record.reminderId].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7AppointmentReminders(record = {}) {
  const score = [record.reminderId, record.appointmentId].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8AppointmentReminders(record = {}) {
  const score = [record.appointmentId, record.channel].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9AppointmentReminders(record = {}) {
  const score = [record.channel, record.scheduledAt].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10AppointmentReminders(record = {}) {
  const score = [record.scheduledAt, record.sentAt].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11AppointmentReminders(record = {}) {
  const score = [record.sentAt, record.attempts].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12AppointmentReminders(record = {}) {
  const score = [record.attempts, record.status].filter(Boolean).length;
  return { rule: "appointment_reminders-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
