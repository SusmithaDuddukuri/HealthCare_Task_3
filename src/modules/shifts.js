/** Shifts domain service for VitaCare healthcare operations. */
export const ShiftsFields = ["shiftId", "employeeId", "date", "startTime", "endTime", "shiftType", "status"];
export const ShiftsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createShifts(input = {}) {
  const now = new Date().toISOString();
  return {
    shiftId: input.shiftId ?? null,
    employeeId: input.employeeId ?? null,
    date: input.date ?? null,
    startTime: input.startTime ?? null,
    endTime: input.endTime ?? null,
    shiftType: input.shiftType ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeShifts(record = {}) {
  const normalized = createShifts(record);
  if (typeof normalized.shiftId === "string") normalized.shiftId = normalized.shiftId.trim();
  if (typeof normalized.employeeId === "string") normalized.employeeId = normalized.employeeId.trim();
  if (typeof normalized.date === "string") normalized.date = normalized.date.trim();
  if (typeof normalized.startTime === "string") normalized.startTime = normalized.startTime.trim();
  if (typeof normalized.endTime === "string") normalized.endTime = normalized.endTime.trim();
  if (typeof normalized.shiftType === "string") normalized.shiftType = normalized.shiftType.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateShifts(record = {}) {
  const errors = {};
  if (record.shiftId === null || record.shiftId === undefined || record.shiftId === "") errors.shiftId = "shiftId is required";
  if (record.employeeId === null || record.employeeId === undefined || record.employeeId === "") errors.employeeId = "employeeId is required";
  if (record.date === null || record.date === undefined || record.date === "") errors.date = "date is required";
  if (record.startTime === null || record.startTime === undefined || record.startTime === "") errors.startTime = "startTime is required";
  if (record.endTime === null || record.endTime === undefined || record.endTime === "") errors.endTime = "endTime is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleShiftsRecords = [
  {
    shiftId: "SHIFTID-0001",
    employeeId: "EMPLOYEEID-0001",
    date: "2026-09-02",
    startTime: `startTime-$1`,
    endTime: `endTime-$1`,
    shiftType: `shiftType-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0002",
    employeeId: "EMPLOYEEID-0002",
    date: "2026-09-03",
    startTime: `startTime-$2`,
    endTime: `endTime-$2`,
    shiftType: `shiftType-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0003",
    employeeId: "EMPLOYEEID-0003",
    date: "2026-09-04",
    startTime: `startTime-$3`,
    endTime: `endTime-$3`,
    shiftType: `shiftType-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0004",
    employeeId: "EMPLOYEEID-0004",
    date: "2026-09-05",
    startTime: `startTime-$4`,
    endTime: `endTime-$4`,
    shiftType: `shiftType-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0005",
    employeeId: "EMPLOYEEID-0005",
    date: "2026-09-06",
    startTime: `startTime-$5`,
    endTime: `endTime-$5`,
    shiftType: `shiftType-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0006",
    employeeId: "EMPLOYEEID-0006",
    date: "2026-09-07",
    startTime: `startTime-$6`,
    endTime: `endTime-$6`,
    shiftType: `shiftType-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0007",
    employeeId: "EMPLOYEEID-0007",
    date: "2026-09-08",
    startTime: `startTime-$7`,
    endTime: `endTime-$7`,
    shiftType: `shiftType-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0008",
    employeeId: "EMPLOYEEID-0008",
    date: "2026-09-09",
    startTime: `startTime-$8`,
    endTime: `endTime-$8`,
    shiftType: `shiftType-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0009",
    employeeId: "EMPLOYEEID-0009",
    date: "2026-09-10",
    startTime: `startTime-$9`,
    endTime: `endTime-$9`,
    shiftType: `shiftType-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0010",
    employeeId: "EMPLOYEEID-0010",
    date: "2026-09-11",
    startTime: `startTime-$10`,
    endTime: `endTime-$10`,
    shiftType: `shiftType-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0011",
    employeeId: "EMPLOYEEID-0011",
    date: "2026-09-12",
    startTime: `startTime-$11`,
    endTime: `endTime-$11`,
    shiftType: `shiftType-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0012",
    employeeId: "EMPLOYEEID-0012",
    date: "2026-09-13",
    startTime: `startTime-$12`,
    endTime: `endTime-$12`,
    shiftType: `shiftType-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0013",
    employeeId: "EMPLOYEEID-0013",
    date: "2026-09-14",
    startTime: `startTime-$13`,
    endTime: `endTime-$13`,
    shiftType: `shiftType-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0014",
    employeeId: "EMPLOYEEID-0014",
    date: "2026-09-15",
    startTime: `startTime-$14`,
    endTime: `endTime-$14`,
    shiftType: `shiftType-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0015",
    employeeId: "EMPLOYEEID-0015",
    date: "2026-09-16",
    startTime: `startTime-$15`,
    endTime: `endTime-$15`,
    shiftType: `shiftType-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0016",
    employeeId: "EMPLOYEEID-0016",
    date: "2026-09-17",
    startTime: `startTime-$16`,
    endTime: `endTime-$16`,
    shiftType: `shiftType-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0017",
    employeeId: "EMPLOYEEID-0017",
    date: "2026-09-18",
    startTime: `startTime-$17`,
    endTime: `endTime-$17`,
    shiftType: `shiftType-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0018",
    employeeId: "EMPLOYEEID-0018",
    date: "2026-09-19",
    startTime: `startTime-$18`,
    endTime: `endTime-$18`,
    shiftType: `shiftType-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0019",
    employeeId: "EMPLOYEEID-0019",
    date: "2026-09-20",
    startTime: `startTime-$19`,
    endTime: `endTime-$19`,
    shiftType: `shiftType-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0020",
    employeeId: "EMPLOYEEID-0020",
    date: "2026-09-21",
    startTime: `startTime-$20`,
    endTime: `endTime-$20`,
    shiftType: `shiftType-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0021",
    employeeId: "EMPLOYEEID-0021",
    date: "2026-09-22",
    startTime: `startTime-$21`,
    endTime: `endTime-$21`,
    shiftType: `shiftType-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0022",
    employeeId: "EMPLOYEEID-0022",
    date: "2026-09-23",
    startTime: `startTime-$22`,
    endTime: `endTime-$22`,
    shiftType: `shiftType-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0023",
    employeeId: "EMPLOYEEID-0023",
    date: "2026-09-24",
    startTime: `startTime-$23`,
    endTime: `endTime-$23`,
    shiftType: `shiftType-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0024",
    employeeId: "EMPLOYEEID-0024",
    date: "2026-09-25",
    startTime: `startTime-$24`,
    endTime: `endTime-$24`,
    shiftType: `shiftType-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0025",
    employeeId: "EMPLOYEEID-0025",
    date: "2026-09-26",
    startTime: `startTime-$25`,
    endTime: `endTime-$25`,
    shiftType: `shiftType-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0026",
    employeeId: "EMPLOYEEID-0026",
    date: "2026-09-27",
    startTime: `startTime-$26`,
    endTime: `endTime-$26`,
    shiftType: `shiftType-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0027",
    employeeId: "EMPLOYEEID-0027",
    date: "2026-09-28",
    startTime: `startTime-$27`,
    endTime: `endTime-$27`,
    shiftType: `shiftType-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0028",
    employeeId: "EMPLOYEEID-0028",
    date: "2026-09-01",
    startTime: `startTime-$28`,
    endTime: `endTime-$28`,
    shiftType: `shiftType-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0029",
    employeeId: "EMPLOYEEID-0029",
    date: "2026-09-02",
    startTime: `startTime-$29`,
    endTime: `endTime-$29`,
    shiftType: `shiftType-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0030",
    employeeId: "EMPLOYEEID-0030",
    date: "2026-09-03",
    startTime: `startTime-$30`,
    endTime: `endTime-$30`,
    shiftType: `shiftType-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0031",
    employeeId: "EMPLOYEEID-0031",
    date: "2026-09-04",
    startTime: `startTime-$31`,
    endTime: `endTime-$31`,
    shiftType: `shiftType-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0032",
    employeeId: "EMPLOYEEID-0032",
    date: "2026-09-05",
    startTime: `startTime-$32`,
    endTime: `endTime-$32`,
    shiftType: `shiftType-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0033",
    employeeId: "EMPLOYEEID-0033",
    date: "2026-09-06",
    startTime: `startTime-$33`,
    endTime: `endTime-$33`,
    shiftType: `shiftType-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0034",
    employeeId: "EMPLOYEEID-0034",
    date: "2026-09-07",
    startTime: `startTime-$34`,
    endTime: `endTime-$34`,
    shiftType: `shiftType-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0035",
    employeeId: "EMPLOYEEID-0035",
    date: "2026-09-08",
    startTime: `startTime-$35`,
    endTime: `endTime-$35`,
    shiftType: `shiftType-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0036",
    employeeId: "EMPLOYEEID-0036",
    date: "2026-09-09",
    startTime: `startTime-$36`,
    endTime: `endTime-$36`,
    shiftType: `shiftType-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0037",
    employeeId: "EMPLOYEEID-0037",
    date: "2026-09-10",
    startTime: `startTime-$37`,
    endTime: `endTime-$37`,
    shiftType: `shiftType-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0038",
    employeeId: "EMPLOYEEID-0038",
    date: "2026-09-11",
    startTime: `startTime-$38`,
    endTime: `endTime-$38`,
    shiftType: `shiftType-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0039",
    employeeId: "EMPLOYEEID-0039",
    date: "2026-09-12",
    startTime: `startTime-$39`,
    endTime: `endTime-$39`,
    shiftType: `shiftType-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0040",
    employeeId: "EMPLOYEEID-0040",
    date: "2026-09-13",
    startTime: `startTime-$40`,
    endTime: `endTime-$40`,
    shiftType: `shiftType-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0041",
    employeeId: "EMPLOYEEID-0041",
    date: "2026-09-14",
    startTime: `startTime-$41`,
    endTime: `endTime-$41`,
    shiftType: `shiftType-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0042",
    employeeId: "EMPLOYEEID-0042",
    date: "2026-09-15",
    startTime: `startTime-$42`,
    endTime: `endTime-$42`,
    shiftType: `shiftType-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0043",
    employeeId: "EMPLOYEEID-0043",
    date: "2026-09-16",
    startTime: `startTime-$43`,
    endTime: `endTime-$43`,
    shiftType: `shiftType-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0044",
    employeeId: "EMPLOYEEID-0044",
    date: "2026-09-17",
    startTime: `startTime-$44`,
    endTime: `endTime-$44`,
    shiftType: `shiftType-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0045",
    employeeId: "EMPLOYEEID-0045",
    date: "2026-09-18",
    startTime: `startTime-$45`,
    endTime: `endTime-$45`,
    shiftType: `shiftType-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0046",
    employeeId: "EMPLOYEEID-0046",
    date: "2026-09-19",
    startTime: `startTime-$46`,
    endTime: `endTime-$46`,
    shiftType: `shiftType-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0047",
    employeeId: "EMPLOYEEID-0047",
    date: "2026-09-20",
    startTime: `startTime-$47`,
    endTime: `endTime-$47`,
    shiftType: `shiftType-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0048",
    employeeId: "EMPLOYEEID-0048",
    date: "2026-09-21",
    startTime: `startTime-$48`,
    endTime: `endTime-$48`,
    shiftType: `shiftType-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0049",
    employeeId: "EMPLOYEEID-0049",
    date: "2026-09-22",
    startTime: `startTime-$49`,
    endTime: `endTime-$49`,
    shiftType: `shiftType-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0050",
    employeeId: "EMPLOYEEID-0050",
    date: "2026-09-23",
    startTime: `startTime-$50`,
    endTime: `endTime-$50`,
    shiftType: `shiftType-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0051",
    employeeId: "EMPLOYEEID-0051",
    date: "2026-09-24",
    startTime: `startTime-$51`,
    endTime: `endTime-$51`,
    shiftType: `shiftType-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0052",
    employeeId: "EMPLOYEEID-0052",
    date: "2026-09-25",
    startTime: `startTime-$52`,
    endTime: `endTime-$52`,
    shiftType: `shiftType-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0053",
    employeeId: "EMPLOYEEID-0053",
    date: "2026-09-26",
    startTime: `startTime-$53`,
    endTime: `endTime-$53`,
    shiftType: `shiftType-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0054",
    employeeId: "EMPLOYEEID-0054",
    date: "2026-09-27",
    startTime: `startTime-$54`,
    endTime: `endTime-$54`,
    shiftType: `shiftType-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0055",
    employeeId: "EMPLOYEEID-0055",
    date: "2026-09-28",
    startTime: `startTime-$55`,
    endTime: `endTime-$55`,
    shiftType: `shiftType-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0056",
    employeeId: "EMPLOYEEID-0056",
    date: "2026-09-01",
    startTime: `startTime-$56`,
    endTime: `endTime-$56`,
    shiftType: `shiftType-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0057",
    employeeId: "EMPLOYEEID-0057",
    date: "2026-09-02",
    startTime: `startTime-$57`,
    endTime: `endTime-$57`,
    shiftType: `shiftType-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0058",
    employeeId: "EMPLOYEEID-0058",
    date: "2026-09-03",
    startTime: `startTime-$58`,
    endTime: `endTime-$58`,
    shiftType: `shiftType-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0059",
    employeeId: "EMPLOYEEID-0059",
    date: "2026-09-04",
    startTime: `startTime-$59`,
    endTime: `endTime-$59`,
    shiftType: `shiftType-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    shiftId: "SHIFTID-0060",
    employeeId: "EMPLOYEEID-0060",
    date: "2026-09-05",
    startTime: `startTime-$60`,
    endTime: `endTime-$60`,
    shiftType: `shiftType-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findShiftsById(records, id) {
  return records.find(record => record.shiftId === id) ?? null;
}
export function filterShifts(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchShifts(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortShifts(records, field = "shiftId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateShifts(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeShifts(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateShifts(records, id, patch = {}) {
  return records.map(record => record.shiftId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeShifts(records, id) {
  return records.filter(record => record.shiftId !== id);
}
export function upsertShifts(records, record) {
  const existing = findShiftsById(records, record.shiftId);
  return existing ? updateShifts(records, record.shiftId, record) : [...records, normalizeShifts(record)];
}
export function groupShiftsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countShiftsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupShiftsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapShiftsToOptions(records, labelField = "employeeId") {
  return records.map(record => ({ value: record.shiftId, label: String(record[labelField] ?? record.shiftId) }));
}
export function mergeShiftsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.shiftId === record.shiftId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditShiftsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateShiftsCompleteness(record = {}) {
  const required = ["shiftId", "employeeId", "date", "startTime", "endTime"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Shifts(record = {}) {
  const score = [record.employeeId, record.date].filter(Boolean).length;
  return { rule: "shifts-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Shifts(record = {}) {
  const score = [record.date, record.startTime].filter(Boolean).length;
  return { rule: "shifts-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Shifts(record = {}) {
  const score = [record.startTime, record.endTime].filter(Boolean).length;
  return { rule: "shifts-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Shifts(record = {}) {
  const score = [record.endTime, record.shiftType].filter(Boolean).length;
  return { rule: "shifts-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Shifts(record = {}) {
  const score = [record.shiftType, record.status].filter(Boolean).length;
  return { rule: "shifts-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Shifts(record = {}) {
  const score = [record.status, record.shiftId].filter(Boolean).length;
  return { rule: "shifts-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Shifts(record = {}) {
  const score = [record.shiftId, record.employeeId].filter(Boolean).length;
  return { rule: "shifts-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Shifts(record = {}) {
  const score = [record.employeeId, record.date].filter(Boolean).length;
  return { rule: "shifts-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Shifts(record = {}) {
  const score = [record.date, record.startTime].filter(Boolean).length;
  return { rule: "shifts-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Shifts(record = {}) {
  const score = [record.startTime, record.endTime].filter(Boolean).length;
  return { rule: "shifts-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Shifts(record = {}) {
  const score = [record.endTime, record.shiftType].filter(Boolean).length;
  return { rule: "shifts-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Shifts(record = {}) {
  const score = [record.shiftType, record.status].filter(Boolean).length;
  return { rule: "shifts-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
