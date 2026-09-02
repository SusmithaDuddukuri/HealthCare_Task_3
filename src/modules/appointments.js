/** Appointments domain service for VitaCare healthcare operations. */
export const AppointmentsFields = ["appointmentId", "patientId", "providerId", "date", "time", "type", "status"];
export const AppointmentsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createAppointments(input = {}) {
  const now = new Date().toISOString();
  return {
    appointmentId: input.appointmentId ?? null,
    patientId: input.patientId ?? null,
    providerId: input.providerId ?? null,
    date: input.date ?? null,
    time: input.time ?? null,
    type: input.type ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeAppointments(record = {}) {
  const normalized = createAppointments(record);
  if (typeof normalized.appointmentId === "string") normalized.appointmentId = normalized.appointmentId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.providerId === "string") normalized.providerId = normalized.providerId.trim();
  if (typeof normalized.date === "string") normalized.date = normalized.date.trim();
  if (typeof normalized.time === "string") normalized.time = normalized.time.trim();
  if (typeof normalized.type === "string") normalized.type = normalized.type.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateAppointments(record = {}) {
  const errors = {};
  if (record.appointmentId === null || record.appointmentId === undefined || record.appointmentId === "") errors.appointmentId = "appointmentId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.providerId === null || record.providerId === undefined || record.providerId === "") errors.providerId = "providerId is required";
  if (record.date === null || record.date === undefined || record.date === "") errors.date = "date is required";
  if (record.time === null || record.time === undefined || record.time === "") errors.time = "time is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleAppointmentsRecords = [
  {
    appointmentId: "APPOINTMENTID-0001",
    patientId: "PATIENTID-0001",
    providerId: "PROVIDERID-0001",
    date: "2026-09-02",
    time: `time-$1`,
    type: `type $1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0002",
    patientId: "PATIENTID-0002",
    providerId: "PROVIDERID-0002",
    date: "2026-09-03",
    time: `time-$2`,
    type: `type $2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0003",
    patientId: "PATIENTID-0003",
    providerId: "PROVIDERID-0003",
    date: "2026-09-04",
    time: `time-$3`,
    type: `type $3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0004",
    patientId: "PATIENTID-0004",
    providerId: "PROVIDERID-0004",
    date: "2026-09-05",
    time: `time-$4`,
    type: `type $4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0005",
    patientId: "PATIENTID-0005",
    providerId: "PROVIDERID-0005",
    date: "2026-09-06",
    time: `time-$5`,
    type: `type $5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0006",
    patientId: "PATIENTID-0006",
    providerId: "PROVIDERID-0006",
    date: "2026-09-07",
    time: `time-$6`,
    type: `type $6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0007",
    patientId: "PATIENTID-0007",
    providerId: "PROVIDERID-0007",
    date: "2026-09-08",
    time: `time-$7`,
    type: `type $7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0008",
    patientId: "PATIENTID-0008",
    providerId: "PROVIDERID-0008",
    date: "2026-09-09",
    time: `time-$8`,
    type: `type $8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0009",
    patientId: "PATIENTID-0009",
    providerId: "PROVIDERID-0009",
    date: "2026-09-10",
    time: `time-$9`,
    type: `type $9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0010",
    patientId: "PATIENTID-0010",
    providerId: "PROVIDERID-0010",
    date: "2026-09-11",
    time: `time-$10`,
    type: `type $10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0011",
    patientId: "PATIENTID-0011",
    providerId: "PROVIDERID-0011",
    date: "2026-09-12",
    time: `time-$11`,
    type: `type $11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0012",
    patientId: "PATIENTID-0012",
    providerId: "PROVIDERID-0012",
    date: "2026-09-13",
    time: `time-$12`,
    type: `type $12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0013",
    patientId: "PATIENTID-0013",
    providerId: "PROVIDERID-0013",
    date: "2026-09-14",
    time: `time-$13`,
    type: `type $13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0014",
    patientId: "PATIENTID-0014",
    providerId: "PROVIDERID-0014",
    date: "2026-09-15",
    time: `time-$14`,
    type: `type $14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0015",
    patientId: "PATIENTID-0015",
    providerId: "PROVIDERID-0015",
    date: "2026-09-16",
    time: `time-$15`,
    type: `type $15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0016",
    patientId: "PATIENTID-0016",
    providerId: "PROVIDERID-0016",
    date: "2026-09-17",
    time: `time-$16`,
    type: `type $16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0017",
    patientId: "PATIENTID-0017",
    providerId: "PROVIDERID-0017",
    date: "2026-09-18",
    time: `time-$17`,
    type: `type $17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0018",
    patientId: "PATIENTID-0018",
    providerId: "PROVIDERID-0018",
    date: "2026-09-19",
    time: `time-$18`,
    type: `type $18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0019",
    patientId: "PATIENTID-0019",
    providerId: "PROVIDERID-0019",
    date: "2026-09-20",
    time: `time-$19`,
    type: `type $19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0020",
    patientId: "PATIENTID-0020",
    providerId: "PROVIDERID-0020",
    date: "2026-09-21",
    time: `time-$20`,
    type: `type $20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0021",
    patientId: "PATIENTID-0021",
    providerId: "PROVIDERID-0021",
    date: "2026-09-22",
    time: `time-$21`,
    type: `type $21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0022",
    patientId: "PATIENTID-0022",
    providerId: "PROVIDERID-0022",
    date: "2026-09-23",
    time: `time-$22`,
    type: `type $22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0023",
    patientId: "PATIENTID-0023",
    providerId: "PROVIDERID-0023",
    date: "2026-09-24",
    time: `time-$23`,
    type: `type $23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0024",
    patientId: "PATIENTID-0024",
    providerId: "PROVIDERID-0024",
    date: "2026-09-25",
    time: `time-$24`,
    type: `type $24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0025",
    patientId: "PATIENTID-0025",
    providerId: "PROVIDERID-0025",
    date: "2026-09-26",
    time: `time-$25`,
    type: `type $25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0026",
    patientId: "PATIENTID-0026",
    providerId: "PROVIDERID-0026",
    date: "2026-09-27",
    time: `time-$26`,
    type: `type $26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0027",
    patientId: "PATIENTID-0027",
    providerId: "PROVIDERID-0027",
    date: "2026-09-28",
    time: `time-$27`,
    type: `type $27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0028",
    patientId: "PATIENTID-0028",
    providerId: "PROVIDERID-0028",
    date: "2026-09-01",
    time: `time-$28`,
    type: `type $28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0029",
    patientId: "PATIENTID-0029",
    providerId: "PROVIDERID-0029",
    date: "2026-09-02",
    time: `time-$29`,
    type: `type $29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0030",
    patientId: "PATIENTID-0030",
    providerId: "PROVIDERID-0030",
    date: "2026-09-03",
    time: `time-$30`,
    type: `type $30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0031",
    patientId: "PATIENTID-0031",
    providerId: "PROVIDERID-0031",
    date: "2026-09-04",
    time: `time-$31`,
    type: `type $31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0032",
    patientId: "PATIENTID-0032",
    providerId: "PROVIDERID-0032",
    date: "2026-09-05",
    time: `time-$32`,
    type: `type $32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0033",
    patientId: "PATIENTID-0033",
    providerId: "PROVIDERID-0033",
    date: "2026-09-06",
    time: `time-$33`,
    type: `type $33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0034",
    patientId: "PATIENTID-0034",
    providerId: "PROVIDERID-0034",
    date: "2026-09-07",
    time: `time-$34`,
    type: `type $34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0035",
    patientId: "PATIENTID-0035",
    providerId: "PROVIDERID-0035",
    date: "2026-09-08",
    time: `time-$35`,
    type: `type $35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0036",
    patientId: "PATIENTID-0036",
    providerId: "PROVIDERID-0036",
    date: "2026-09-09",
    time: `time-$36`,
    type: `type $36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0037",
    patientId: "PATIENTID-0037",
    providerId: "PROVIDERID-0037",
    date: "2026-09-10",
    time: `time-$37`,
    type: `type $37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0038",
    patientId: "PATIENTID-0038",
    providerId: "PROVIDERID-0038",
    date: "2026-09-11",
    time: `time-$38`,
    type: `type $38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0039",
    patientId: "PATIENTID-0039",
    providerId: "PROVIDERID-0039",
    date: "2026-09-12",
    time: `time-$39`,
    type: `type $39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0040",
    patientId: "PATIENTID-0040",
    providerId: "PROVIDERID-0040",
    date: "2026-09-13",
    time: `time-$40`,
    type: `type $40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0041",
    patientId: "PATIENTID-0041",
    providerId: "PROVIDERID-0041",
    date: "2026-09-14",
    time: `time-$41`,
    type: `type $41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0042",
    patientId: "PATIENTID-0042",
    providerId: "PROVIDERID-0042",
    date: "2026-09-15",
    time: `time-$42`,
    type: `type $42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0043",
    patientId: "PATIENTID-0043",
    providerId: "PROVIDERID-0043",
    date: "2026-09-16",
    time: `time-$43`,
    type: `type $43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0044",
    patientId: "PATIENTID-0044",
    providerId: "PROVIDERID-0044",
    date: "2026-09-17",
    time: `time-$44`,
    type: `type $44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0045",
    patientId: "PATIENTID-0045",
    providerId: "PROVIDERID-0045",
    date: "2026-09-18",
    time: `time-$45`,
    type: `type $45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0046",
    patientId: "PATIENTID-0046",
    providerId: "PROVIDERID-0046",
    date: "2026-09-19",
    time: `time-$46`,
    type: `type $46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0047",
    patientId: "PATIENTID-0047",
    providerId: "PROVIDERID-0047",
    date: "2026-09-20",
    time: `time-$47`,
    type: `type $47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0048",
    patientId: "PATIENTID-0048",
    providerId: "PROVIDERID-0048",
    date: "2026-09-21",
    time: `time-$48`,
    type: `type $48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0049",
    patientId: "PATIENTID-0049",
    providerId: "PROVIDERID-0049",
    date: "2026-09-22",
    time: `time-$49`,
    type: `type $49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0050",
    patientId: "PATIENTID-0050",
    providerId: "PROVIDERID-0050",
    date: "2026-09-23",
    time: `time-$50`,
    type: `type $50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0051",
    patientId: "PATIENTID-0051",
    providerId: "PROVIDERID-0051",
    date: "2026-09-24",
    time: `time-$51`,
    type: `type $51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0052",
    patientId: "PATIENTID-0052",
    providerId: "PROVIDERID-0052",
    date: "2026-09-25",
    time: `time-$52`,
    type: `type $52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0053",
    patientId: "PATIENTID-0053",
    providerId: "PROVIDERID-0053",
    date: "2026-09-26",
    time: `time-$53`,
    type: `type $53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0054",
    patientId: "PATIENTID-0054",
    providerId: "PROVIDERID-0054",
    date: "2026-09-27",
    time: `time-$54`,
    type: `type $54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0055",
    patientId: "PATIENTID-0055",
    providerId: "PROVIDERID-0055",
    date: "2026-09-28",
    time: `time-$55`,
    type: `type $55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0056",
    patientId: "PATIENTID-0056",
    providerId: "PROVIDERID-0056",
    date: "2026-09-01",
    time: `time-$56`,
    type: `type $56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0057",
    patientId: "PATIENTID-0057",
    providerId: "PROVIDERID-0057",
    date: "2026-09-02",
    time: `time-$57`,
    type: `type $57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0058",
    patientId: "PATIENTID-0058",
    providerId: "PROVIDERID-0058",
    date: "2026-09-03",
    time: `time-$58`,
    type: `type $58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0059",
    patientId: "PATIENTID-0059",
    providerId: "PROVIDERID-0059",
    date: "2026-09-04",
    time: `time-$59`,
    type: `type $59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    appointmentId: "APPOINTMENTID-0060",
    patientId: "PATIENTID-0060",
    providerId: "PROVIDERID-0060",
    date: "2026-09-05",
    time: `time-$60`,
    type: `type $60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findAppointmentsById(records, id) {
  return records.find(record => record.appointmentId === id) ?? null;
}
export function filterAppointments(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchAppointments(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortAppointments(records, field = "appointmentId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateAppointments(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeAppointments(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateAppointments(records, id, patch = {}) {
  return records.map(record => record.appointmentId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeAppointments(records, id) {
  return records.filter(record => record.appointmentId !== id);
}
export function upsertAppointments(records, record) {
  const existing = findAppointmentsById(records, record.appointmentId);
  return existing ? updateAppointments(records, record.appointmentId, record) : [...records, normalizeAppointments(record)];
}
export function groupAppointmentsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countAppointmentsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupAppointmentsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapAppointmentsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.appointmentId, label: String(record[labelField] ?? record.appointmentId) }));
}
export function mergeAppointmentsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.appointmentId === record.appointmentId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditAppointmentsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateAppointmentsCompleteness(record = {}) {
  const required = ["appointmentId", "patientId", "providerId", "date", "time"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Appointments(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "appointments-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Appointments(record = {}) {
  const score = [record.providerId, record.date].filter(Boolean).length;
  return { rule: "appointments-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Appointments(record = {}) {
  const score = [record.date, record.time].filter(Boolean).length;
  return { rule: "appointments-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Appointments(record = {}) {
  const score = [record.time, record.type].filter(Boolean).length;
  return { rule: "appointments-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Appointments(record = {}) {
  const score = [record.type, record.status].filter(Boolean).length;
  return { rule: "appointments-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Appointments(record = {}) {
  const score = [record.status, record.appointmentId].filter(Boolean).length;
  return { rule: "appointments-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Appointments(record = {}) {
  const score = [record.appointmentId, record.patientId].filter(Boolean).length;
  return { rule: "appointments-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Appointments(record = {}) {
  const score = [record.patientId, record.providerId].filter(Boolean).length;
  return { rule: "appointments-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Appointments(record = {}) {
  const score = [record.providerId, record.date].filter(Boolean).length;
  return { rule: "appointments-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Appointments(record = {}) {
  const score = [record.date, record.time].filter(Boolean).length;
  return { rule: "appointments-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Appointments(record = {}) {
  const score = [record.time, record.type].filter(Boolean).length;
  return { rule: "appointments-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Appointments(record = {}) {
  const score = [record.type, record.status].filter(Boolean).length;
  return { rule: "appointments-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
