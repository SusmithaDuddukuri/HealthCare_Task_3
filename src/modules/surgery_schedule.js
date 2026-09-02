/** SurgerySchedule domain service for VitaCare healthcare operations. */
export const SurgeryScheduleFields = ["surgeryId", "patientId", "surgeonId", "procedure", "operatingRoom", "scheduledAt", "status"];
export const SurgeryScheduleStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createSurgerySchedule(input = {}) {
  const now = new Date().toISOString();
  return {
    surgeryId: input.surgeryId ?? null,
    patientId: input.patientId ?? null,
    surgeonId: input.surgeonId ?? null,
    procedure: input.procedure ?? null,
    operatingRoom: input.operatingRoom ?? null,
    scheduledAt: input.scheduledAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeSurgerySchedule(record = {}) {
  const normalized = createSurgerySchedule(record);
  if (typeof normalized.surgeryId === "string") normalized.surgeryId = normalized.surgeryId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.surgeonId === "string") normalized.surgeonId = normalized.surgeonId.trim();
  if (typeof normalized.procedure === "string") normalized.procedure = normalized.procedure.trim();
  if (typeof normalized.operatingRoom === "string") normalized.operatingRoom = normalized.operatingRoom.trim();
  if (typeof normalized.scheduledAt === "string") normalized.scheduledAt = normalized.scheduledAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateSurgerySchedule(record = {}) {
  const errors = {};
  if (record.surgeryId === null || record.surgeryId === undefined || record.surgeryId === "") errors.surgeryId = "surgeryId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.surgeonId === null || record.surgeonId === undefined || record.surgeonId === "") errors.surgeonId = "surgeonId is required";
  if (record.procedure === null || record.procedure === undefined || record.procedure === "") errors.procedure = "procedure is required";
  if (record.operatingRoom === null || record.operatingRoom === undefined || record.operatingRoom === "") errors.operatingRoom = "operatingRoom is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleSurgeryScheduleRecords = [
  {
    surgeryId: "SURGERYID-0001",
    patientId: "PATIENTID-0001",
    surgeonId: "SURGEONID-0001",
    procedure: `procedure-$1`,
    operatingRoom: `operatingRoom-$1`,
    scheduledAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0002",
    patientId: "PATIENTID-0002",
    surgeonId: "SURGEONID-0002",
    procedure: `procedure-$2`,
    operatingRoom: `operatingRoom-$2`,
    scheduledAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0003",
    patientId: "PATIENTID-0003",
    surgeonId: "SURGEONID-0003",
    procedure: `procedure-$3`,
    operatingRoom: `operatingRoom-$3`,
    scheduledAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0004",
    patientId: "PATIENTID-0004",
    surgeonId: "SURGEONID-0004",
    procedure: `procedure-$4`,
    operatingRoom: `operatingRoom-$4`,
    scheduledAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0005",
    patientId: "PATIENTID-0005",
    surgeonId: "SURGEONID-0005",
    procedure: `procedure-$5`,
    operatingRoom: `operatingRoom-$5`,
    scheduledAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0006",
    patientId: "PATIENTID-0006",
    surgeonId: "SURGEONID-0006",
    procedure: `procedure-$6`,
    operatingRoom: `operatingRoom-$6`,
    scheduledAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0007",
    patientId: "PATIENTID-0007",
    surgeonId: "SURGEONID-0007",
    procedure: `procedure-$7`,
    operatingRoom: `operatingRoom-$7`,
    scheduledAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0008",
    patientId: "PATIENTID-0008",
    surgeonId: "SURGEONID-0008",
    procedure: `procedure-$8`,
    operatingRoom: `operatingRoom-$8`,
    scheduledAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0009",
    patientId: "PATIENTID-0009",
    surgeonId: "SURGEONID-0009",
    procedure: `procedure-$9`,
    operatingRoom: `operatingRoom-$9`,
    scheduledAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0010",
    patientId: "PATIENTID-0010",
    surgeonId: "SURGEONID-0010",
    procedure: `procedure-$10`,
    operatingRoom: `operatingRoom-$10`,
    scheduledAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0011",
    patientId: "PATIENTID-0011",
    surgeonId: "SURGEONID-0011",
    procedure: `procedure-$11`,
    operatingRoom: `operatingRoom-$11`,
    scheduledAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0012",
    patientId: "PATIENTID-0012",
    surgeonId: "SURGEONID-0012",
    procedure: `procedure-$12`,
    operatingRoom: `operatingRoom-$12`,
    scheduledAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0013",
    patientId: "PATIENTID-0013",
    surgeonId: "SURGEONID-0013",
    procedure: `procedure-$13`,
    operatingRoom: `operatingRoom-$13`,
    scheduledAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0014",
    patientId: "PATIENTID-0014",
    surgeonId: "SURGEONID-0014",
    procedure: `procedure-$14`,
    operatingRoom: `operatingRoom-$14`,
    scheduledAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0015",
    patientId: "PATIENTID-0015",
    surgeonId: "SURGEONID-0015",
    procedure: `procedure-$15`,
    operatingRoom: `operatingRoom-$15`,
    scheduledAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0016",
    patientId: "PATIENTID-0016",
    surgeonId: "SURGEONID-0016",
    procedure: `procedure-$16`,
    operatingRoom: `operatingRoom-$16`,
    scheduledAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0017",
    patientId: "PATIENTID-0017",
    surgeonId: "SURGEONID-0017",
    procedure: `procedure-$17`,
    operatingRoom: `operatingRoom-$17`,
    scheduledAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0018",
    patientId: "PATIENTID-0018",
    surgeonId: "SURGEONID-0018",
    procedure: `procedure-$18`,
    operatingRoom: `operatingRoom-$18`,
    scheduledAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0019",
    patientId: "PATIENTID-0019",
    surgeonId: "SURGEONID-0019",
    procedure: `procedure-$19`,
    operatingRoom: `operatingRoom-$19`,
    scheduledAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0020",
    patientId: "PATIENTID-0020",
    surgeonId: "SURGEONID-0020",
    procedure: `procedure-$20`,
    operatingRoom: `operatingRoom-$20`,
    scheduledAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0021",
    patientId: "PATIENTID-0021",
    surgeonId: "SURGEONID-0021",
    procedure: `procedure-$21`,
    operatingRoom: `operatingRoom-$21`,
    scheduledAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0022",
    patientId: "PATIENTID-0022",
    surgeonId: "SURGEONID-0022",
    procedure: `procedure-$22`,
    operatingRoom: `operatingRoom-$22`,
    scheduledAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0023",
    patientId: "PATIENTID-0023",
    surgeonId: "SURGEONID-0023",
    procedure: `procedure-$23`,
    operatingRoom: `operatingRoom-$23`,
    scheduledAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0024",
    patientId: "PATIENTID-0024",
    surgeonId: "SURGEONID-0024",
    procedure: `procedure-$24`,
    operatingRoom: `operatingRoom-$24`,
    scheduledAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0025",
    patientId: "PATIENTID-0025",
    surgeonId: "SURGEONID-0025",
    procedure: `procedure-$25`,
    operatingRoom: `operatingRoom-$25`,
    scheduledAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0026",
    patientId: "PATIENTID-0026",
    surgeonId: "SURGEONID-0026",
    procedure: `procedure-$26`,
    operatingRoom: `operatingRoom-$26`,
    scheduledAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0027",
    patientId: "PATIENTID-0027",
    surgeonId: "SURGEONID-0027",
    procedure: `procedure-$27`,
    operatingRoom: `operatingRoom-$27`,
    scheduledAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0028",
    patientId: "PATIENTID-0028",
    surgeonId: "SURGEONID-0028",
    procedure: `procedure-$28`,
    operatingRoom: `operatingRoom-$28`,
    scheduledAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0029",
    patientId: "PATIENTID-0029",
    surgeonId: "SURGEONID-0029",
    procedure: `procedure-$29`,
    operatingRoom: `operatingRoom-$29`,
    scheduledAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0030",
    patientId: "PATIENTID-0030",
    surgeonId: "SURGEONID-0030",
    procedure: `procedure-$30`,
    operatingRoom: `operatingRoom-$30`,
    scheduledAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0031",
    patientId: "PATIENTID-0031",
    surgeonId: "SURGEONID-0031",
    procedure: `procedure-$31`,
    operatingRoom: `operatingRoom-$31`,
    scheduledAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0032",
    patientId: "PATIENTID-0032",
    surgeonId: "SURGEONID-0032",
    procedure: `procedure-$32`,
    operatingRoom: `operatingRoom-$32`,
    scheduledAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0033",
    patientId: "PATIENTID-0033",
    surgeonId: "SURGEONID-0033",
    procedure: `procedure-$33`,
    operatingRoom: `operatingRoom-$33`,
    scheduledAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0034",
    patientId: "PATIENTID-0034",
    surgeonId: "SURGEONID-0034",
    procedure: `procedure-$34`,
    operatingRoom: `operatingRoom-$34`,
    scheduledAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0035",
    patientId: "PATIENTID-0035",
    surgeonId: "SURGEONID-0035",
    procedure: `procedure-$35`,
    operatingRoom: `operatingRoom-$35`,
    scheduledAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0036",
    patientId: "PATIENTID-0036",
    surgeonId: "SURGEONID-0036",
    procedure: `procedure-$36`,
    operatingRoom: `operatingRoom-$36`,
    scheduledAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0037",
    patientId: "PATIENTID-0037",
    surgeonId: "SURGEONID-0037",
    procedure: `procedure-$37`,
    operatingRoom: `operatingRoom-$37`,
    scheduledAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0038",
    patientId: "PATIENTID-0038",
    surgeonId: "SURGEONID-0038",
    procedure: `procedure-$38`,
    operatingRoom: `operatingRoom-$38`,
    scheduledAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0039",
    patientId: "PATIENTID-0039",
    surgeonId: "SURGEONID-0039",
    procedure: `procedure-$39`,
    operatingRoom: `operatingRoom-$39`,
    scheduledAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0040",
    patientId: "PATIENTID-0040",
    surgeonId: "SURGEONID-0040",
    procedure: `procedure-$40`,
    operatingRoom: `operatingRoom-$40`,
    scheduledAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0041",
    patientId: "PATIENTID-0041",
    surgeonId: "SURGEONID-0041",
    procedure: `procedure-$41`,
    operatingRoom: `operatingRoom-$41`,
    scheduledAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0042",
    patientId: "PATIENTID-0042",
    surgeonId: "SURGEONID-0042",
    procedure: `procedure-$42`,
    operatingRoom: `operatingRoom-$42`,
    scheduledAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0043",
    patientId: "PATIENTID-0043",
    surgeonId: "SURGEONID-0043",
    procedure: `procedure-$43`,
    operatingRoom: `operatingRoom-$43`,
    scheduledAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0044",
    patientId: "PATIENTID-0044",
    surgeonId: "SURGEONID-0044",
    procedure: `procedure-$44`,
    operatingRoom: `operatingRoom-$44`,
    scheduledAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0045",
    patientId: "PATIENTID-0045",
    surgeonId: "SURGEONID-0045",
    procedure: `procedure-$45`,
    operatingRoom: `operatingRoom-$45`,
    scheduledAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0046",
    patientId: "PATIENTID-0046",
    surgeonId: "SURGEONID-0046",
    procedure: `procedure-$46`,
    operatingRoom: `operatingRoom-$46`,
    scheduledAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0047",
    patientId: "PATIENTID-0047",
    surgeonId: "SURGEONID-0047",
    procedure: `procedure-$47`,
    operatingRoom: `operatingRoom-$47`,
    scheduledAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0048",
    patientId: "PATIENTID-0048",
    surgeonId: "SURGEONID-0048",
    procedure: `procedure-$48`,
    operatingRoom: `operatingRoom-$48`,
    scheduledAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0049",
    patientId: "PATIENTID-0049",
    surgeonId: "SURGEONID-0049",
    procedure: `procedure-$49`,
    operatingRoom: `operatingRoom-$49`,
    scheduledAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0050",
    patientId: "PATIENTID-0050",
    surgeonId: "SURGEONID-0050",
    procedure: `procedure-$50`,
    operatingRoom: `operatingRoom-$50`,
    scheduledAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0051",
    patientId: "PATIENTID-0051",
    surgeonId: "SURGEONID-0051",
    procedure: `procedure-$51`,
    operatingRoom: `operatingRoom-$51`,
    scheduledAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0052",
    patientId: "PATIENTID-0052",
    surgeonId: "SURGEONID-0052",
    procedure: `procedure-$52`,
    operatingRoom: `operatingRoom-$52`,
    scheduledAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0053",
    patientId: "PATIENTID-0053",
    surgeonId: "SURGEONID-0053",
    procedure: `procedure-$53`,
    operatingRoom: `operatingRoom-$53`,
    scheduledAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0054",
    patientId: "PATIENTID-0054",
    surgeonId: "SURGEONID-0054",
    procedure: `procedure-$54`,
    operatingRoom: `operatingRoom-$54`,
    scheduledAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0055",
    patientId: "PATIENTID-0055",
    surgeonId: "SURGEONID-0055",
    procedure: `procedure-$55`,
    operatingRoom: `operatingRoom-$55`,
    scheduledAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0056",
    patientId: "PATIENTID-0056",
    surgeonId: "SURGEONID-0056",
    procedure: `procedure-$56`,
    operatingRoom: `operatingRoom-$56`,
    scheduledAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0057",
    patientId: "PATIENTID-0057",
    surgeonId: "SURGEONID-0057",
    procedure: `procedure-$57`,
    operatingRoom: `operatingRoom-$57`,
    scheduledAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0058",
    patientId: "PATIENTID-0058",
    surgeonId: "SURGEONID-0058",
    procedure: `procedure-$58`,
    operatingRoom: `operatingRoom-$58`,
    scheduledAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0059",
    patientId: "PATIENTID-0059",
    surgeonId: "SURGEONID-0059",
    procedure: `procedure-$59`,
    operatingRoom: `operatingRoom-$59`,
    scheduledAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    surgeryId: "SURGERYID-0060",
    patientId: "PATIENTID-0060",
    surgeonId: "SURGEONID-0060",
    procedure: `procedure-$60`,
    operatingRoom: `operatingRoom-$60`,
    scheduledAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findSurgeryScheduleById(records, id) {
  return records.find(record => record.surgeryId === id) ?? null;
}
export function filterSurgerySchedule(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchSurgerySchedule(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortSurgerySchedule(records, field = "surgeryId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateSurgerySchedule(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeSurgerySchedule(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateSurgerySchedule(records, id, patch = {}) {
  return records.map(record => record.surgeryId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeSurgerySchedule(records, id) {
  return records.filter(record => record.surgeryId !== id);
}
export function upsertSurgerySchedule(records, record) {
  const existing = findSurgeryScheduleById(records, record.surgeryId);
  return existing ? updateSurgerySchedule(records, record.surgeryId, record) : [...records, normalizeSurgerySchedule(record)];
}
export function groupSurgeryScheduleBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countSurgeryScheduleBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupSurgeryScheduleBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapSurgeryScheduleToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.surgeryId, label: String(record[labelField] ?? record.surgeryId) }));
}
export function mergeSurgeryScheduleLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.surgeryId === record.surgeryId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditSurgeryScheduleChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateSurgeryScheduleCompleteness(record = {}) {
  const required = ["surgeryId", "patientId", "surgeonId", "procedure", "operatingRoom"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1SurgerySchedule(record = {}) {
  const score = [record.patientId, record.surgeonId].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2SurgerySchedule(record = {}) {
  const score = [record.surgeonId, record.procedure].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3SurgerySchedule(record = {}) {
  const score = [record.procedure, record.operatingRoom].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4SurgerySchedule(record = {}) {
  const score = [record.operatingRoom, record.scheduledAt].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5SurgerySchedule(record = {}) {
  const score = [record.scheduledAt, record.status].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6SurgerySchedule(record = {}) {
  const score = [record.status, record.surgeryId].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7SurgerySchedule(record = {}) {
  const score = [record.surgeryId, record.patientId].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8SurgerySchedule(record = {}) {
  const score = [record.patientId, record.surgeonId].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9SurgerySchedule(record = {}) {
  const score = [record.surgeonId, record.procedure].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10SurgerySchedule(record = {}) {
  const score = [record.procedure, record.operatingRoom].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11SurgerySchedule(record = {}) {
  const score = [record.operatingRoom, record.scheduledAt].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12SurgerySchedule(record = {}) {
  const score = [record.scheduledAt, record.status].filter(Boolean).length;
  return { rule: "surgery_schedule-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
