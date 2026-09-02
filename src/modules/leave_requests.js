/** LeaveRequests domain service for VitaCare healthcare operations. */
export const LeaveRequestsFields = ["leaveId", "employeeId", "type", "startDate", "endDate", "days", "status"];
export const LeaveRequestsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createLeaveRequests(input = {}) {
  const now = new Date().toISOString();
  return {
    leaveId: input.leaveId ?? null,
    employeeId: input.employeeId ?? null,
    type: input.type ?? null,
    startDate: input.startDate ?? null,
    endDate: input.endDate ?? null,
    days: input.days ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeLeaveRequests(record = {}) {
  const normalized = createLeaveRequests(record);
  if (typeof normalized.leaveId === "string") normalized.leaveId = normalized.leaveId.trim();
  if (typeof normalized.employeeId === "string") normalized.employeeId = normalized.employeeId.trim();
  if (typeof normalized.type === "string") normalized.type = normalized.type.trim();
  if (typeof normalized.startDate === "string") normalized.startDate = normalized.startDate.trim();
  if (typeof normalized.endDate === "string") normalized.endDate = normalized.endDate.trim();
  if (typeof normalized.days === "string") normalized.days = normalized.days.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateLeaveRequests(record = {}) {
  const errors = {};
  if (record.leaveId === null || record.leaveId === undefined || record.leaveId === "") errors.leaveId = "leaveId is required";
  if (record.employeeId === null || record.employeeId === undefined || record.employeeId === "") errors.employeeId = "employeeId is required";
  if (record.type === null || record.type === undefined || record.type === "") errors.type = "type is required";
  if (record.startDate === null || record.startDate === undefined || record.startDate === "") errors.startDate = "startDate is required";
  if (record.endDate === null || record.endDate === undefined || record.endDate === "") errors.endDate = "endDate is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleLeaveRequestsRecords = [
  {
    leaveId: "LEAVEID-0001",
    employeeId: "EMPLOYEEID-0001",
    type: `type $1`,
    startDate: "2026-09-02",
    endDate: "2026-09-02",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0002",
    employeeId: "EMPLOYEEID-0002",
    type: `type $2`,
    startDate: "2026-09-03",
    endDate: "2026-09-03",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0003",
    employeeId: "EMPLOYEEID-0003",
    type: `type $3`,
    startDate: "2026-09-04",
    endDate: "2026-09-04",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0004",
    employeeId: "EMPLOYEEID-0004",
    type: `type $4`,
    startDate: "2026-09-05",
    endDate: "2026-09-05",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0005",
    employeeId: "EMPLOYEEID-0005",
    type: `type $5`,
    startDate: "2026-09-06",
    endDate: "2026-09-06",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0006",
    employeeId: "EMPLOYEEID-0006",
    type: `type $6`,
    startDate: "2026-09-07",
    endDate: "2026-09-07",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0007",
    employeeId: "EMPLOYEEID-0007",
    type: `type $7`,
    startDate: "2026-09-08",
    endDate: "2026-09-08",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0008",
    employeeId: "EMPLOYEEID-0008",
    type: `type $8`,
    startDate: "2026-09-09",
    endDate: "2026-09-09",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0009",
    employeeId: "EMPLOYEEID-0009",
    type: `type $9`,
    startDate: "2026-09-10",
    endDate: "2026-09-10",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0010",
    employeeId: "EMPLOYEEID-0010",
    type: `type $10`,
    startDate: "2026-09-11",
    endDate: "2026-09-11",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0011",
    employeeId: "EMPLOYEEID-0011",
    type: `type $11`,
    startDate: "2026-09-12",
    endDate: "2026-09-12",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0012",
    employeeId: "EMPLOYEEID-0012",
    type: `type $12`,
    startDate: "2026-09-13",
    endDate: "2026-09-13",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0013",
    employeeId: "EMPLOYEEID-0013",
    type: `type $13`,
    startDate: "2026-09-14",
    endDate: "2026-09-14",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0014",
    employeeId: "EMPLOYEEID-0014",
    type: `type $14`,
    startDate: "2026-09-15",
    endDate: "2026-09-15",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0015",
    employeeId: "EMPLOYEEID-0015",
    type: `type $15`,
    startDate: "2026-09-16",
    endDate: "2026-09-16",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0016",
    employeeId: "EMPLOYEEID-0016",
    type: `type $16`,
    startDate: "2026-09-17",
    endDate: "2026-09-17",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0017",
    employeeId: "EMPLOYEEID-0017",
    type: `type $17`,
    startDate: "2026-09-18",
    endDate: "2026-09-18",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0018",
    employeeId: "EMPLOYEEID-0018",
    type: `type $18`,
    startDate: "2026-09-19",
    endDate: "2026-09-19",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0019",
    employeeId: "EMPLOYEEID-0019",
    type: `type $19`,
    startDate: "2026-09-20",
    endDate: "2026-09-20",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0020",
    employeeId: "EMPLOYEEID-0020",
    type: `type $20`,
    startDate: "2026-09-21",
    endDate: "2026-09-21",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0021",
    employeeId: "EMPLOYEEID-0021",
    type: `type $21`,
    startDate: "2026-09-22",
    endDate: "2026-09-22",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0022",
    employeeId: "EMPLOYEEID-0022",
    type: `type $22`,
    startDate: "2026-09-23",
    endDate: "2026-09-23",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0023",
    employeeId: "EMPLOYEEID-0023",
    type: `type $23`,
    startDate: "2026-09-24",
    endDate: "2026-09-24",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0024",
    employeeId: "EMPLOYEEID-0024",
    type: `type $24`,
    startDate: "2026-09-25",
    endDate: "2026-09-25",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0025",
    employeeId: "EMPLOYEEID-0025",
    type: `type $25`,
    startDate: "2026-09-26",
    endDate: "2026-09-26",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0026",
    employeeId: "EMPLOYEEID-0026",
    type: `type $26`,
    startDate: "2026-09-27",
    endDate: "2026-09-27",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0027",
    employeeId: "EMPLOYEEID-0027",
    type: `type $27`,
    startDate: "2026-09-28",
    endDate: "2026-09-28",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0028",
    employeeId: "EMPLOYEEID-0028",
    type: `type $28`,
    startDate: "2026-09-01",
    endDate: "2026-09-01",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0029",
    employeeId: "EMPLOYEEID-0029",
    type: `type $29`,
    startDate: "2026-09-02",
    endDate: "2026-09-02",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0030",
    employeeId: "EMPLOYEEID-0030",
    type: `type $30`,
    startDate: "2026-09-03",
    endDate: "2026-09-03",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0031",
    employeeId: "EMPLOYEEID-0031",
    type: `type $31`,
    startDate: "2026-09-04",
    endDate: "2026-09-04",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0032",
    employeeId: "EMPLOYEEID-0032",
    type: `type $32`,
    startDate: "2026-09-05",
    endDate: "2026-09-05",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0033",
    employeeId: "EMPLOYEEID-0033",
    type: `type $33`,
    startDate: "2026-09-06",
    endDate: "2026-09-06",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0034",
    employeeId: "EMPLOYEEID-0034",
    type: `type $34`,
    startDate: "2026-09-07",
    endDate: "2026-09-07",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0035",
    employeeId: "EMPLOYEEID-0035",
    type: `type $35`,
    startDate: "2026-09-08",
    endDate: "2026-09-08",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0036",
    employeeId: "EMPLOYEEID-0036",
    type: `type $36`,
    startDate: "2026-09-09",
    endDate: "2026-09-09",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0037",
    employeeId: "EMPLOYEEID-0037",
    type: `type $37`,
    startDate: "2026-09-10",
    endDate: "2026-09-10",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0038",
    employeeId: "EMPLOYEEID-0038",
    type: `type $38`,
    startDate: "2026-09-11",
    endDate: "2026-09-11",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0039",
    employeeId: "EMPLOYEEID-0039",
    type: `type $39`,
    startDate: "2026-09-12",
    endDate: "2026-09-12",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0040",
    employeeId: "EMPLOYEEID-0040",
    type: `type $40`,
    startDate: "2026-09-13",
    endDate: "2026-09-13",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0041",
    employeeId: "EMPLOYEEID-0041",
    type: `type $41`,
    startDate: "2026-09-14",
    endDate: "2026-09-14",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0042",
    employeeId: "EMPLOYEEID-0042",
    type: `type $42`,
    startDate: "2026-09-15",
    endDate: "2026-09-15",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0043",
    employeeId: "EMPLOYEEID-0043",
    type: `type $43`,
    startDate: "2026-09-16",
    endDate: "2026-09-16",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0044",
    employeeId: "EMPLOYEEID-0044",
    type: `type $44`,
    startDate: "2026-09-17",
    endDate: "2026-09-17",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0045",
    employeeId: "EMPLOYEEID-0045",
    type: `type $45`,
    startDate: "2026-09-18",
    endDate: "2026-09-18",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0046",
    employeeId: "EMPLOYEEID-0046",
    type: `type $46`,
    startDate: "2026-09-19",
    endDate: "2026-09-19",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0047",
    employeeId: "EMPLOYEEID-0047",
    type: `type $47`,
    startDate: "2026-09-20",
    endDate: "2026-09-20",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0048",
    employeeId: "EMPLOYEEID-0048",
    type: `type $48`,
    startDate: "2026-09-21",
    endDate: "2026-09-21",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0049",
    employeeId: "EMPLOYEEID-0049",
    type: `type $49`,
    startDate: "2026-09-22",
    endDate: "2026-09-22",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0050",
    employeeId: "EMPLOYEEID-0050",
    type: `type $50`,
    startDate: "2026-09-23",
    endDate: "2026-09-23",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0051",
    employeeId: "EMPLOYEEID-0051",
    type: `type $51`,
    startDate: "2026-09-24",
    endDate: "2026-09-24",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0052",
    employeeId: "EMPLOYEEID-0052",
    type: `type $52`,
    startDate: "2026-09-25",
    endDate: "2026-09-25",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0053",
    employeeId: "EMPLOYEEID-0053",
    type: `type $53`,
    startDate: "2026-09-26",
    endDate: "2026-09-26",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0054",
    employeeId: "EMPLOYEEID-0054",
    type: `type $54`,
    startDate: "2026-09-27",
    endDate: "2026-09-27",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0055",
    employeeId: "EMPLOYEEID-0055",
    type: `type $55`,
    startDate: "2026-09-28",
    endDate: "2026-09-28",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0056",
    employeeId: "EMPLOYEEID-0056",
    type: `type $56`,
    startDate: "2026-09-01",
    endDate: "2026-09-01",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0057",
    employeeId: "EMPLOYEEID-0057",
    type: `type $57`,
    startDate: "2026-09-02",
    endDate: "2026-09-02",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0058",
    employeeId: "EMPLOYEEID-0058",
    type: `type $58`,
    startDate: "2026-09-03",
    endDate: "2026-09-03",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0059",
    employeeId: "EMPLOYEEID-0059",
    type: `type $59`,
    startDate: "2026-09-04",
    endDate: "2026-09-04",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    leaveId: "LEAVEID-0060",
    employeeId: "EMPLOYEEID-0060",
    type: `type $60`,
    startDate: "2026-09-05",
    endDate: "2026-09-05",
    days: (i % 20) + 1,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findLeaveRequestsById(records, id) {
  return records.find(record => record.leaveId === id) ?? null;
}
export function filterLeaveRequests(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchLeaveRequests(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortLeaveRequests(records, field = "leaveId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateLeaveRequests(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeLeaveRequests(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateLeaveRequests(records, id, patch = {}) {
  return records.map(record => record.leaveId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeLeaveRequests(records, id) {
  return records.filter(record => record.leaveId !== id);
}
export function upsertLeaveRequests(records, record) {
  const existing = findLeaveRequestsById(records, record.leaveId);
  return existing ? updateLeaveRequests(records, record.leaveId, record) : [...records, normalizeLeaveRequests(record)];
}
export function groupLeaveRequestsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countLeaveRequestsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupLeaveRequestsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapLeaveRequestsToOptions(records, labelField = "employeeId") {
  return records.map(record => ({ value: record.leaveId, label: String(record[labelField] ?? record.leaveId) }));
}
export function mergeLeaveRequestsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.leaveId === record.leaveId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditLeaveRequestsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateLeaveRequestsCompleteness(record = {}) {
  const required = ["leaveId", "employeeId", "type", "startDate", "endDate"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1LeaveRequests(record = {}) {
  const score = [record.employeeId, record.type].filter(Boolean).length;
  return { rule: "leave_requests-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2LeaveRequests(record = {}) {
  const score = [record.type, record.startDate].filter(Boolean).length;
  return { rule: "leave_requests-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3LeaveRequests(record = {}) {
  const score = [record.startDate, record.endDate].filter(Boolean).length;
  return { rule: "leave_requests-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4LeaveRequests(record = {}) {
  const score = [record.endDate, record.days].filter(Boolean).length;
  return { rule: "leave_requests-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5LeaveRequests(record = {}) {
  const score = [record.days, record.status].filter(Boolean).length;
  return { rule: "leave_requests-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6LeaveRequests(record = {}) {
  const score = [record.status, record.leaveId].filter(Boolean).length;
  return { rule: "leave_requests-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7LeaveRequests(record = {}) {
  const score = [record.leaveId, record.employeeId].filter(Boolean).length;
  return { rule: "leave_requests-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8LeaveRequests(record = {}) {
  const score = [record.employeeId, record.type].filter(Boolean).length;
  return { rule: "leave_requests-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9LeaveRequests(record = {}) {
  const score = [record.type, record.startDate].filter(Boolean).length;
  return { rule: "leave_requests-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10LeaveRequests(record = {}) {
  const score = [record.startDate, record.endDate].filter(Boolean).length;
  return { rule: "leave_requests-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11LeaveRequests(record = {}) {
  const score = [record.endDate, record.days].filter(Boolean).length;
  return { rule: "leave_requests-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12LeaveRequests(record = {}) {
  const score = [record.days, record.status].filter(Boolean).length;
  return { rule: "leave_requests-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
