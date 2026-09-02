/** NursingNotes domain service for VitaCare healthcare operations. */
export const NursingNotesFields = ["noteId", "patientId", "nurseId", "shift", "observations", "createdAt", "status"];
export const NursingNotesStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createNursingNotes(input = {}) {
  const now = new Date().toISOString();
  return {
    noteId: input.noteId ?? null,
    patientId: input.patientId ?? null,
    nurseId: input.nurseId ?? null,
    shift: input.shift ?? null,
    observations: input.observations ?? null,
    createdAt: input.createdAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeNursingNotes(record = {}) {
  const normalized = createNursingNotes(record);
  if (typeof normalized.noteId === "string") normalized.noteId = normalized.noteId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.nurseId === "string") normalized.nurseId = normalized.nurseId.trim();
  if (typeof normalized.shift === "string") normalized.shift = normalized.shift.trim();
  if (typeof normalized.observations === "string") normalized.observations = normalized.observations.trim();
  if (typeof normalized.createdAt === "string") normalized.createdAt = normalized.createdAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateNursingNotes(record = {}) {
  const errors = {};
  if (record.noteId === null || record.noteId === undefined || record.noteId === "") errors.noteId = "noteId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.nurseId === null || record.nurseId === undefined || record.nurseId === "") errors.nurseId = "nurseId is required";
  if (record.shift === null || record.shift === undefined || record.shift === "") errors.shift = "shift is required";
  if (record.observations === null || record.observations === undefined || record.observations === "") errors.observations = "observations is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleNursingNotesRecords = [
  {
    noteId: "NOTEID-0001",
    patientId: "PATIENTID-0001",
    nurseId: "NURSEID-0001",
    shift: `shift-$1`,
    observations: `observations-$1`,
    createdAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0002",
    patientId: "PATIENTID-0002",
    nurseId: "NURSEID-0002",
    shift: `shift-$2`,
    observations: `observations-$2`,
    createdAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0003",
    patientId: "PATIENTID-0003",
    nurseId: "NURSEID-0003",
    shift: `shift-$3`,
    observations: `observations-$3`,
    createdAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0004",
    patientId: "PATIENTID-0004",
    nurseId: "NURSEID-0004",
    shift: `shift-$4`,
    observations: `observations-$4`,
    createdAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0005",
    patientId: "PATIENTID-0005",
    nurseId: "NURSEID-0005",
    shift: `shift-$5`,
    observations: `observations-$5`,
    createdAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0006",
    patientId: "PATIENTID-0006",
    nurseId: "NURSEID-0006",
    shift: `shift-$6`,
    observations: `observations-$6`,
    createdAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0007",
    patientId: "PATIENTID-0007",
    nurseId: "NURSEID-0007",
    shift: `shift-$7`,
    observations: `observations-$7`,
    createdAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0008",
    patientId: "PATIENTID-0008",
    nurseId: "NURSEID-0008",
    shift: `shift-$8`,
    observations: `observations-$8`,
    createdAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0009",
    patientId: "PATIENTID-0009",
    nurseId: "NURSEID-0009",
    shift: `shift-$9`,
    observations: `observations-$9`,
    createdAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0010",
    patientId: "PATIENTID-0010",
    nurseId: "NURSEID-0010",
    shift: `shift-$10`,
    observations: `observations-$10`,
    createdAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0011",
    patientId: "PATIENTID-0011",
    nurseId: "NURSEID-0011",
    shift: `shift-$11`,
    observations: `observations-$11`,
    createdAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0012",
    patientId: "PATIENTID-0012",
    nurseId: "NURSEID-0012",
    shift: `shift-$12`,
    observations: `observations-$12`,
    createdAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0013",
    patientId: "PATIENTID-0013",
    nurseId: "NURSEID-0013",
    shift: `shift-$13`,
    observations: `observations-$13`,
    createdAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0014",
    patientId: "PATIENTID-0014",
    nurseId: "NURSEID-0014",
    shift: `shift-$14`,
    observations: `observations-$14`,
    createdAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0015",
    patientId: "PATIENTID-0015",
    nurseId: "NURSEID-0015",
    shift: `shift-$15`,
    observations: `observations-$15`,
    createdAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0016",
    patientId: "PATIENTID-0016",
    nurseId: "NURSEID-0016",
    shift: `shift-$16`,
    observations: `observations-$16`,
    createdAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0017",
    patientId: "PATIENTID-0017",
    nurseId: "NURSEID-0017",
    shift: `shift-$17`,
    observations: `observations-$17`,
    createdAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0018",
    patientId: "PATIENTID-0018",
    nurseId: "NURSEID-0018",
    shift: `shift-$18`,
    observations: `observations-$18`,
    createdAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0019",
    patientId: "PATIENTID-0019",
    nurseId: "NURSEID-0019",
    shift: `shift-$19`,
    observations: `observations-$19`,
    createdAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0020",
    patientId: "PATIENTID-0020",
    nurseId: "NURSEID-0020",
    shift: `shift-$20`,
    observations: `observations-$20`,
    createdAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0021",
    patientId: "PATIENTID-0021",
    nurseId: "NURSEID-0021",
    shift: `shift-$21`,
    observations: `observations-$21`,
    createdAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0022",
    patientId: "PATIENTID-0022",
    nurseId: "NURSEID-0022",
    shift: `shift-$22`,
    observations: `observations-$22`,
    createdAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0023",
    patientId: "PATIENTID-0023",
    nurseId: "NURSEID-0023",
    shift: `shift-$23`,
    observations: `observations-$23`,
    createdAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0024",
    patientId: "PATIENTID-0024",
    nurseId: "NURSEID-0024",
    shift: `shift-$24`,
    observations: `observations-$24`,
    createdAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0025",
    patientId: "PATIENTID-0025",
    nurseId: "NURSEID-0025",
    shift: `shift-$25`,
    observations: `observations-$25`,
    createdAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0026",
    patientId: "PATIENTID-0026",
    nurseId: "NURSEID-0026",
    shift: `shift-$26`,
    observations: `observations-$26`,
    createdAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0027",
    patientId: "PATIENTID-0027",
    nurseId: "NURSEID-0027",
    shift: `shift-$27`,
    observations: `observations-$27`,
    createdAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0028",
    patientId: "PATIENTID-0028",
    nurseId: "NURSEID-0028",
    shift: `shift-$28`,
    observations: `observations-$28`,
    createdAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0029",
    patientId: "PATIENTID-0029",
    nurseId: "NURSEID-0029",
    shift: `shift-$29`,
    observations: `observations-$29`,
    createdAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0030",
    patientId: "PATIENTID-0030",
    nurseId: "NURSEID-0030",
    shift: `shift-$30`,
    observations: `observations-$30`,
    createdAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0031",
    patientId: "PATIENTID-0031",
    nurseId: "NURSEID-0031",
    shift: `shift-$31`,
    observations: `observations-$31`,
    createdAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0032",
    patientId: "PATIENTID-0032",
    nurseId: "NURSEID-0032",
    shift: `shift-$32`,
    observations: `observations-$32`,
    createdAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0033",
    patientId: "PATIENTID-0033",
    nurseId: "NURSEID-0033",
    shift: `shift-$33`,
    observations: `observations-$33`,
    createdAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0034",
    patientId: "PATIENTID-0034",
    nurseId: "NURSEID-0034",
    shift: `shift-$34`,
    observations: `observations-$34`,
    createdAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0035",
    patientId: "PATIENTID-0035",
    nurseId: "NURSEID-0035",
    shift: `shift-$35`,
    observations: `observations-$35`,
    createdAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0036",
    patientId: "PATIENTID-0036",
    nurseId: "NURSEID-0036",
    shift: `shift-$36`,
    observations: `observations-$36`,
    createdAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0037",
    patientId: "PATIENTID-0037",
    nurseId: "NURSEID-0037",
    shift: `shift-$37`,
    observations: `observations-$37`,
    createdAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0038",
    patientId: "PATIENTID-0038",
    nurseId: "NURSEID-0038",
    shift: `shift-$38`,
    observations: `observations-$38`,
    createdAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0039",
    patientId: "PATIENTID-0039",
    nurseId: "NURSEID-0039",
    shift: `shift-$39`,
    observations: `observations-$39`,
    createdAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0040",
    patientId: "PATIENTID-0040",
    nurseId: "NURSEID-0040",
    shift: `shift-$40`,
    observations: `observations-$40`,
    createdAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0041",
    patientId: "PATIENTID-0041",
    nurseId: "NURSEID-0041",
    shift: `shift-$41`,
    observations: `observations-$41`,
    createdAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0042",
    patientId: "PATIENTID-0042",
    nurseId: "NURSEID-0042",
    shift: `shift-$42`,
    observations: `observations-$42`,
    createdAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0043",
    patientId: "PATIENTID-0043",
    nurseId: "NURSEID-0043",
    shift: `shift-$43`,
    observations: `observations-$43`,
    createdAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0044",
    patientId: "PATIENTID-0044",
    nurseId: "NURSEID-0044",
    shift: `shift-$44`,
    observations: `observations-$44`,
    createdAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0045",
    patientId: "PATIENTID-0045",
    nurseId: "NURSEID-0045",
    shift: `shift-$45`,
    observations: `observations-$45`,
    createdAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0046",
    patientId: "PATIENTID-0046",
    nurseId: "NURSEID-0046",
    shift: `shift-$46`,
    observations: `observations-$46`,
    createdAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0047",
    patientId: "PATIENTID-0047",
    nurseId: "NURSEID-0047",
    shift: `shift-$47`,
    observations: `observations-$47`,
    createdAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0048",
    patientId: "PATIENTID-0048",
    nurseId: "NURSEID-0048",
    shift: `shift-$48`,
    observations: `observations-$48`,
    createdAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0049",
    patientId: "PATIENTID-0049",
    nurseId: "NURSEID-0049",
    shift: `shift-$49`,
    observations: `observations-$49`,
    createdAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0050",
    patientId: "PATIENTID-0050",
    nurseId: "NURSEID-0050",
    shift: `shift-$50`,
    observations: `observations-$50`,
    createdAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0051",
    patientId: "PATIENTID-0051",
    nurseId: "NURSEID-0051",
    shift: `shift-$51`,
    observations: `observations-$51`,
    createdAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0052",
    patientId: "PATIENTID-0052",
    nurseId: "NURSEID-0052",
    shift: `shift-$52`,
    observations: `observations-$52`,
    createdAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0053",
    patientId: "PATIENTID-0053",
    nurseId: "NURSEID-0053",
    shift: `shift-$53`,
    observations: `observations-$53`,
    createdAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0054",
    patientId: "PATIENTID-0054",
    nurseId: "NURSEID-0054",
    shift: `shift-$54`,
    observations: `observations-$54`,
    createdAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0055",
    patientId: "PATIENTID-0055",
    nurseId: "NURSEID-0055",
    shift: `shift-$55`,
    observations: `observations-$55`,
    createdAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0056",
    patientId: "PATIENTID-0056",
    nurseId: "NURSEID-0056",
    shift: `shift-$56`,
    observations: `observations-$56`,
    createdAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0057",
    patientId: "PATIENTID-0057",
    nurseId: "NURSEID-0057",
    shift: `shift-$57`,
    observations: `observations-$57`,
    createdAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0058",
    patientId: "PATIENTID-0058",
    nurseId: "NURSEID-0058",
    shift: `shift-$58`,
    observations: `observations-$58`,
    createdAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0059",
    patientId: "PATIENTID-0059",
    nurseId: "NURSEID-0059",
    shift: `shift-$59`,
    observations: `observations-$59`,
    createdAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    noteId: "NOTEID-0060",
    patientId: "PATIENTID-0060",
    nurseId: "NURSEID-0060",
    shift: `shift-$60`,
    observations: `observations-$60`,
    createdAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findNursingNotesById(records, id) {
  return records.find(record => record.noteId === id) ?? null;
}
export function filterNursingNotes(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchNursingNotes(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortNursingNotes(records, field = "noteId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateNursingNotes(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeNursingNotes(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateNursingNotes(records, id, patch = {}) {
  return records.map(record => record.noteId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeNursingNotes(records, id) {
  return records.filter(record => record.noteId !== id);
}
export function upsertNursingNotes(records, record) {
  const existing = findNursingNotesById(records, record.noteId);
  return existing ? updateNursingNotes(records, record.noteId, record) : [...records, normalizeNursingNotes(record)];
}
export function groupNursingNotesBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countNursingNotesBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupNursingNotesBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapNursingNotesToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.noteId, label: String(record[labelField] ?? record.noteId) }));
}
export function mergeNursingNotesLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.noteId === record.noteId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditNursingNotesChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateNursingNotesCompleteness(record = {}) {
  const required = ["noteId", "patientId", "nurseId", "shift", "observations"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1NursingNotes(record = {}) {
  const score = [record.patientId, record.nurseId].filter(Boolean).length;
  return { rule: "nursing_notes-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2NursingNotes(record = {}) {
  const score = [record.nurseId, record.shift].filter(Boolean).length;
  return { rule: "nursing_notes-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3NursingNotes(record = {}) {
  const score = [record.shift, record.observations].filter(Boolean).length;
  return { rule: "nursing_notes-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4NursingNotes(record = {}) {
  const score = [record.observations, record.createdAt].filter(Boolean).length;
  return { rule: "nursing_notes-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5NursingNotes(record = {}) {
  const score = [record.createdAt, record.status].filter(Boolean).length;
  return { rule: "nursing_notes-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6NursingNotes(record = {}) {
  const score = [record.status, record.noteId].filter(Boolean).length;
  return { rule: "nursing_notes-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7NursingNotes(record = {}) {
  const score = [record.noteId, record.patientId].filter(Boolean).length;
  return { rule: "nursing_notes-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8NursingNotes(record = {}) {
  const score = [record.patientId, record.nurseId].filter(Boolean).length;
  return { rule: "nursing_notes-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9NursingNotes(record = {}) {
  const score = [record.nurseId, record.shift].filter(Boolean).length;
  return { rule: "nursing_notes-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10NursingNotes(record = {}) {
  const score = [record.shift, record.observations].filter(Boolean).length;
  return { rule: "nursing_notes-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11NursingNotes(record = {}) {
  const score = [record.observations, record.createdAt].filter(Boolean).length;
  return { rule: "nursing_notes-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12NursingNotes(record = {}) {
  const score = [record.createdAt, record.status].filter(Boolean).length;
  return { rule: "nursing_notes-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
