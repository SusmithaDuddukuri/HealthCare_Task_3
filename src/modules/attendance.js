/** Attendance domain service for VitaCare healthcare operations. */
export const AttendanceFields = ["attendanceId", "employeeId", "date", "clockIn", "clockOut", "hours", "status"];
export const AttendanceStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createAttendance(input = {}) {
  const now = new Date().toISOString();
  return {
    attendanceId: input.attendanceId ?? null,
    employeeId: input.employeeId ?? null,
    date: input.date ?? null,
    clockIn: input.clockIn ?? null,
    clockOut: input.clockOut ?? null,
    hours: input.hours ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeAttendance(record = {}) {
  const normalized = createAttendance(record);
  if (typeof normalized.attendanceId === "string") normalized.attendanceId = normalized.attendanceId.trim();
  if (typeof normalized.employeeId === "string") normalized.employeeId = normalized.employeeId.trim();
  if (typeof normalized.date === "string") normalized.date = normalized.date.trim();
  if (typeof normalized.clockIn === "string") normalized.clockIn = normalized.clockIn.trim();
  if (typeof normalized.clockOut === "string") normalized.clockOut = normalized.clockOut.trim();
  if (typeof normalized.hours === "string") normalized.hours = normalized.hours.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateAttendance(record = {}) {
  const errors = {};
  if (record.attendanceId === null || record.attendanceId === undefined || record.attendanceId === "") errors.attendanceId = "attendanceId is required";
  if (record.employeeId === null || record.employeeId === undefined || record.employeeId === "") errors.employeeId = "employeeId is required";
  if (record.date === null || record.date === undefined || record.date === "") errors.date = "date is required";
  if (record.clockIn === null || record.clockIn === undefined || record.clockIn === "") errors.clockIn = "clockIn is required";
  if (record.clockOut === null || record.clockOut === undefined || record.clockOut === "") errors.clockOut = "clockOut is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleAttendanceRecords = [
  {
    attendanceId: "ATTENDANCEID-0001",
    employeeId: "EMPLOYEEID-0001",
    date: "2026-09-02",
    clockIn: `clockIn-$1`,
    clockOut: `clockOut-$1`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0002",
    employeeId: "EMPLOYEEID-0002",
    date: "2026-09-03",
    clockIn: `clockIn-$2`,
    clockOut: `clockOut-$2`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0003",
    employeeId: "EMPLOYEEID-0003",
    date: "2026-09-04",
    clockIn: `clockIn-$3`,
    clockOut: `clockOut-$3`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0004",
    employeeId: "EMPLOYEEID-0004",
    date: "2026-09-05",
    clockIn: `clockIn-$4`,
    clockOut: `clockOut-$4`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0005",
    employeeId: "EMPLOYEEID-0005",
    date: "2026-09-06",
    clockIn: `clockIn-$5`,
    clockOut: `clockOut-$5`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0006",
    employeeId: "EMPLOYEEID-0006",
    date: "2026-09-07",
    clockIn: `clockIn-$6`,
    clockOut: `clockOut-$6`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0007",
    employeeId: "EMPLOYEEID-0007",
    date: "2026-09-08",
    clockIn: `clockIn-$7`,
    clockOut: `clockOut-$7`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0008",
    employeeId: "EMPLOYEEID-0008",
    date: "2026-09-09",
    clockIn: `clockIn-$8`,
    clockOut: `clockOut-$8`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0009",
    employeeId: "EMPLOYEEID-0009",
    date: "2026-09-10",
    clockIn: `clockIn-$9`,
    clockOut: `clockOut-$9`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0010",
    employeeId: "EMPLOYEEID-0010",
    date: "2026-09-11",
    clockIn: `clockIn-$10`,
    clockOut: `clockOut-$10`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0011",
    employeeId: "EMPLOYEEID-0011",
    date: "2026-09-12",
    clockIn: `clockIn-$11`,
    clockOut: `clockOut-$11`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0012",
    employeeId: "EMPLOYEEID-0012",
    date: "2026-09-13",
    clockIn: `clockIn-$12`,
    clockOut: `clockOut-$12`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0013",
    employeeId: "EMPLOYEEID-0013",
    date: "2026-09-14",
    clockIn: `clockIn-$13`,
    clockOut: `clockOut-$13`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0014",
    employeeId: "EMPLOYEEID-0014",
    date: "2026-09-15",
    clockIn: `clockIn-$14`,
    clockOut: `clockOut-$14`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0015",
    employeeId: "EMPLOYEEID-0015",
    date: "2026-09-16",
    clockIn: `clockIn-$15`,
    clockOut: `clockOut-$15`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0016",
    employeeId: "EMPLOYEEID-0016",
    date: "2026-09-17",
    clockIn: `clockIn-$16`,
    clockOut: `clockOut-$16`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0017",
    employeeId: "EMPLOYEEID-0017",
    date: "2026-09-18",
    clockIn: `clockIn-$17`,
    clockOut: `clockOut-$17`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0018",
    employeeId: "EMPLOYEEID-0018",
    date: "2026-09-19",
    clockIn: `clockIn-$18`,
    clockOut: `clockOut-$18`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0019",
    employeeId: "EMPLOYEEID-0019",
    date: "2026-09-20",
    clockIn: `clockIn-$19`,
    clockOut: `clockOut-$19`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0020",
    employeeId: "EMPLOYEEID-0020",
    date: "2026-09-21",
    clockIn: `clockIn-$20`,
    clockOut: `clockOut-$20`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0021",
    employeeId: "EMPLOYEEID-0021",
    date: "2026-09-22",
    clockIn: `clockIn-$21`,
    clockOut: `clockOut-$21`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0022",
    employeeId: "EMPLOYEEID-0022",
    date: "2026-09-23",
    clockIn: `clockIn-$22`,
    clockOut: `clockOut-$22`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0023",
    employeeId: "EMPLOYEEID-0023",
    date: "2026-09-24",
    clockIn: `clockIn-$23`,
    clockOut: `clockOut-$23`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0024",
    employeeId: "EMPLOYEEID-0024",
    date: "2026-09-25",
    clockIn: `clockIn-$24`,
    clockOut: `clockOut-$24`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0025",
    employeeId: "EMPLOYEEID-0025",
    date: "2026-09-26",
    clockIn: `clockIn-$25`,
    clockOut: `clockOut-$25`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0026",
    employeeId: "EMPLOYEEID-0026",
    date: "2026-09-27",
    clockIn: `clockIn-$26`,
    clockOut: `clockOut-$26`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0027",
    employeeId: "EMPLOYEEID-0027",
    date: "2026-09-28",
    clockIn: `clockIn-$27`,
    clockOut: `clockOut-$27`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0028",
    employeeId: "EMPLOYEEID-0028",
    date: "2026-09-01",
    clockIn: `clockIn-$28`,
    clockOut: `clockOut-$28`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0029",
    employeeId: "EMPLOYEEID-0029",
    date: "2026-09-02",
    clockIn: `clockIn-$29`,
    clockOut: `clockOut-$29`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0030",
    employeeId: "EMPLOYEEID-0030",
    date: "2026-09-03",
    clockIn: `clockIn-$30`,
    clockOut: `clockOut-$30`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0031",
    employeeId: "EMPLOYEEID-0031",
    date: "2026-09-04",
    clockIn: `clockIn-$31`,
    clockOut: `clockOut-$31`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0032",
    employeeId: "EMPLOYEEID-0032",
    date: "2026-09-05",
    clockIn: `clockIn-$32`,
    clockOut: `clockOut-$32`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0033",
    employeeId: "EMPLOYEEID-0033",
    date: "2026-09-06",
    clockIn: `clockIn-$33`,
    clockOut: `clockOut-$33`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0034",
    employeeId: "EMPLOYEEID-0034",
    date: "2026-09-07",
    clockIn: `clockIn-$34`,
    clockOut: `clockOut-$34`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0035",
    employeeId: "EMPLOYEEID-0035",
    date: "2026-09-08",
    clockIn: `clockIn-$35`,
    clockOut: `clockOut-$35`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0036",
    employeeId: "EMPLOYEEID-0036",
    date: "2026-09-09",
    clockIn: `clockIn-$36`,
    clockOut: `clockOut-$36`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0037",
    employeeId: "EMPLOYEEID-0037",
    date: "2026-09-10",
    clockIn: `clockIn-$37`,
    clockOut: `clockOut-$37`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0038",
    employeeId: "EMPLOYEEID-0038",
    date: "2026-09-11",
    clockIn: `clockIn-$38`,
    clockOut: `clockOut-$38`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0039",
    employeeId: "EMPLOYEEID-0039",
    date: "2026-09-12",
    clockIn: `clockIn-$39`,
    clockOut: `clockOut-$39`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0040",
    employeeId: "EMPLOYEEID-0040",
    date: "2026-09-13",
    clockIn: `clockIn-$40`,
    clockOut: `clockOut-$40`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0041",
    employeeId: "EMPLOYEEID-0041",
    date: "2026-09-14",
    clockIn: `clockIn-$41`,
    clockOut: `clockOut-$41`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0042",
    employeeId: "EMPLOYEEID-0042",
    date: "2026-09-15",
    clockIn: `clockIn-$42`,
    clockOut: `clockOut-$42`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0043",
    employeeId: "EMPLOYEEID-0043",
    date: "2026-09-16",
    clockIn: `clockIn-$43`,
    clockOut: `clockOut-$43`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0044",
    employeeId: "EMPLOYEEID-0044",
    date: "2026-09-17",
    clockIn: `clockIn-$44`,
    clockOut: `clockOut-$44`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0045",
    employeeId: "EMPLOYEEID-0045",
    date: "2026-09-18",
    clockIn: `clockIn-$45`,
    clockOut: `clockOut-$45`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0046",
    employeeId: "EMPLOYEEID-0046",
    date: "2026-09-19",
    clockIn: `clockIn-$46`,
    clockOut: `clockOut-$46`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0047",
    employeeId: "EMPLOYEEID-0047",
    date: "2026-09-20",
    clockIn: `clockIn-$47`,
    clockOut: `clockOut-$47`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0048",
    employeeId: "EMPLOYEEID-0048",
    date: "2026-09-21",
    clockIn: `clockIn-$48`,
    clockOut: `clockOut-$48`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0049",
    employeeId: "EMPLOYEEID-0049",
    date: "2026-09-22",
    clockIn: `clockIn-$49`,
    clockOut: `clockOut-$49`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0050",
    employeeId: "EMPLOYEEID-0050",
    date: "2026-09-23",
    clockIn: `clockIn-$50`,
    clockOut: `clockOut-$50`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0051",
    employeeId: "EMPLOYEEID-0051",
    date: "2026-09-24",
    clockIn: `clockIn-$51`,
    clockOut: `clockOut-$51`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0052",
    employeeId: "EMPLOYEEID-0052",
    date: "2026-09-25",
    clockIn: `clockIn-$52`,
    clockOut: `clockOut-$52`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0053",
    employeeId: "EMPLOYEEID-0053",
    date: "2026-09-26",
    clockIn: `clockIn-$53`,
    clockOut: `clockOut-$53`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0054",
    employeeId: "EMPLOYEEID-0054",
    date: "2026-09-27",
    clockIn: `clockIn-$54`,
    clockOut: `clockOut-$54`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0055",
    employeeId: "EMPLOYEEID-0055",
    date: "2026-09-28",
    clockIn: `clockIn-$55`,
    clockOut: `clockOut-$55`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0056",
    employeeId: "EMPLOYEEID-0056",
    date: "2026-09-01",
    clockIn: `clockIn-$56`,
    clockOut: `clockOut-$56`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0057",
    employeeId: "EMPLOYEEID-0057",
    date: "2026-09-02",
    clockIn: `clockIn-$57`,
    clockOut: `clockOut-$57`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0058",
    employeeId: "EMPLOYEEID-0058",
    date: "2026-09-03",
    clockIn: `clockIn-$58`,
    clockOut: `clockOut-$58`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0059",
    employeeId: "EMPLOYEEID-0059",
    date: "2026-09-04",
    clockIn: `clockIn-$59`,
    clockOut: `clockOut-$59`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    attendanceId: "ATTENDANCEID-0060",
    employeeId: "EMPLOYEEID-0060",
    date: "2026-09-05",
    clockIn: `clockIn-$60`,
    clockOut: `clockOut-$60`,
    hours: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findAttendanceById(records, id) {
  return records.find(record => record.attendanceId === id) ?? null;
}
export function filterAttendance(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchAttendance(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortAttendance(records, field = "attendanceId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateAttendance(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeAttendance(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateAttendance(records, id, patch = {}) {
  return records.map(record => record.attendanceId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeAttendance(records, id) {
  return records.filter(record => record.attendanceId !== id);
}
export function upsertAttendance(records, record) {
  const existing = findAttendanceById(records, record.attendanceId);
  return existing ? updateAttendance(records, record.attendanceId, record) : [...records, normalizeAttendance(record)];
}
export function groupAttendanceBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countAttendanceBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupAttendanceBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapAttendanceToOptions(records, labelField = "employeeId") {
  return records.map(record => ({ value: record.attendanceId, label: String(record[labelField] ?? record.attendanceId) }));
}
export function mergeAttendanceLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.attendanceId === record.attendanceId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditAttendanceChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateAttendanceCompleteness(record = {}) {
  const required = ["attendanceId", "employeeId", "date", "clockIn", "clockOut"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Attendance(record = {}) {
  const score = [record.employeeId, record.date].filter(Boolean).length;
  return { rule: "attendance-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Attendance(record = {}) {
  const score = [record.date, record.clockIn].filter(Boolean).length;
  return { rule: "attendance-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Attendance(record = {}) {
  const score = [record.clockIn, record.clockOut].filter(Boolean).length;
  return { rule: "attendance-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Attendance(record = {}) {
  const score = [record.clockOut, record.hours].filter(Boolean).length;
  return { rule: "attendance-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Attendance(record = {}) {
  const score = [record.hours, record.status].filter(Boolean).length;
  return { rule: "attendance-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Attendance(record = {}) {
  const score = [record.status, record.attendanceId].filter(Boolean).length;
  return { rule: "attendance-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Attendance(record = {}) {
  const score = [record.attendanceId, record.employeeId].filter(Boolean).length;
  return { rule: "attendance-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Attendance(record = {}) {
  const score = [record.employeeId, record.date].filter(Boolean).length;
  return { rule: "attendance-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Attendance(record = {}) {
  const score = [record.date, record.clockIn].filter(Boolean).length;
  return { rule: "attendance-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Attendance(record = {}) {
  const score = [record.clockIn, record.clockOut].filter(Boolean).length;
  return { rule: "attendance-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Attendance(record = {}) {
  const score = [record.clockOut, record.hours].filter(Boolean).length;
  return { rule: "attendance-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Attendance(record = {}) {
  const score = [record.hours, record.status].filter(Boolean).length;
  return { rule: "attendance-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
