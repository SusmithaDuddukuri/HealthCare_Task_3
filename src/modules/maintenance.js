/** Maintenance domain service for VitaCare healthcare operations. */
export const MaintenanceFields = ["maintenanceId", "assetId", "technicianId", "scheduledDate", "completedDate", "cost", "status"];
export const MaintenanceStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createMaintenance(input = {}) {
  const now = new Date().toISOString();
  return {
    maintenanceId: input.maintenanceId ?? null,
    assetId: input.assetId ?? null,
    technicianId: input.technicianId ?? null,
    scheduledDate: input.scheduledDate ?? null,
    completedDate: input.completedDate ?? null,
    cost: input.cost ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeMaintenance(record = {}) {
  const normalized = createMaintenance(record);
  if (typeof normalized.maintenanceId === "string") normalized.maintenanceId = normalized.maintenanceId.trim();
  if (typeof normalized.assetId === "string") normalized.assetId = normalized.assetId.trim();
  if (typeof normalized.technicianId === "string") normalized.technicianId = normalized.technicianId.trim();
  if (typeof normalized.scheduledDate === "string") normalized.scheduledDate = normalized.scheduledDate.trim();
  if (typeof normalized.completedDate === "string") normalized.completedDate = normalized.completedDate.trim();
  if (typeof normalized.cost === "string") normalized.cost = normalized.cost.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateMaintenance(record = {}) {
  const errors = {};
  if (record.maintenanceId === null || record.maintenanceId === undefined || record.maintenanceId === "") errors.maintenanceId = "maintenanceId is required";
  if (record.assetId === null || record.assetId === undefined || record.assetId === "") errors.assetId = "assetId is required";
  if (record.technicianId === null || record.technicianId === undefined || record.technicianId === "") errors.technicianId = "technicianId is required";
  if (record.scheduledDate === null || record.scheduledDate === undefined || record.scheduledDate === "") errors.scheduledDate = "scheduledDate is required";
  if (record.completedDate === null || record.completedDate === undefined || record.completedDate === "") errors.completedDate = "completedDate is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleMaintenanceRecords = [
  {
    maintenanceId: "MAINTENANCEID-0001",
    assetId: "ASSETID-0001",
    technicianId: "TECHNICIANID-0001",
    scheduledDate: "2026-09-02",
    completedDate: "2026-09-02",
    cost: `cost-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0002",
    assetId: "ASSETID-0002",
    technicianId: "TECHNICIANID-0002",
    scheduledDate: "2026-09-03",
    completedDate: "2026-09-03",
    cost: `cost-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0003",
    assetId: "ASSETID-0003",
    technicianId: "TECHNICIANID-0003",
    scheduledDate: "2026-09-04",
    completedDate: "2026-09-04",
    cost: `cost-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0004",
    assetId: "ASSETID-0004",
    technicianId: "TECHNICIANID-0004",
    scheduledDate: "2026-09-05",
    completedDate: "2026-09-05",
    cost: `cost-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0005",
    assetId: "ASSETID-0005",
    technicianId: "TECHNICIANID-0005",
    scheduledDate: "2026-09-06",
    completedDate: "2026-09-06",
    cost: `cost-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0006",
    assetId: "ASSETID-0006",
    technicianId: "TECHNICIANID-0006",
    scheduledDate: "2026-09-07",
    completedDate: "2026-09-07",
    cost: `cost-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0007",
    assetId: "ASSETID-0007",
    technicianId: "TECHNICIANID-0007",
    scheduledDate: "2026-09-08",
    completedDate: "2026-09-08",
    cost: `cost-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0008",
    assetId: "ASSETID-0008",
    technicianId: "TECHNICIANID-0008",
    scheduledDate: "2026-09-09",
    completedDate: "2026-09-09",
    cost: `cost-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0009",
    assetId: "ASSETID-0009",
    technicianId: "TECHNICIANID-0009",
    scheduledDate: "2026-09-10",
    completedDate: "2026-09-10",
    cost: `cost-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0010",
    assetId: "ASSETID-0010",
    technicianId: "TECHNICIANID-0010",
    scheduledDate: "2026-09-11",
    completedDate: "2026-09-11",
    cost: `cost-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0011",
    assetId: "ASSETID-0011",
    technicianId: "TECHNICIANID-0011",
    scheduledDate: "2026-09-12",
    completedDate: "2026-09-12",
    cost: `cost-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0012",
    assetId: "ASSETID-0012",
    technicianId: "TECHNICIANID-0012",
    scheduledDate: "2026-09-13",
    completedDate: "2026-09-13",
    cost: `cost-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0013",
    assetId: "ASSETID-0013",
    technicianId: "TECHNICIANID-0013",
    scheduledDate: "2026-09-14",
    completedDate: "2026-09-14",
    cost: `cost-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0014",
    assetId: "ASSETID-0014",
    technicianId: "TECHNICIANID-0014",
    scheduledDate: "2026-09-15",
    completedDate: "2026-09-15",
    cost: `cost-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0015",
    assetId: "ASSETID-0015",
    technicianId: "TECHNICIANID-0015",
    scheduledDate: "2026-09-16",
    completedDate: "2026-09-16",
    cost: `cost-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0016",
    assetId: "ASSETID-0016",
    technicianId: "TECHNICIANID-0016",
    scheduledDate: "2026-09-17",
    completedDate: "2026-09-17",
    cost: `cost-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0017",
    assetId: "ASSETID-0017",
    technicianId: "TECHNICIANID-0017",
    scheduledDate: "2026-09-18",
    completedDate: "2026-09-18",
    cost: `cost-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0018",
    assetId: "ASSETID-0018",
    technicianId: "TECHNICIANID-0018",
    scheduledDate: "2026-09-19",
    completedDate: "2026-09-19",
    cost: `cost-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0019",
    assetId: "ASSETID-0019",
    technicianId: "TECHNICIANID-0019",
    scheduledDate: "2026-09-20",
    completedDate: "2026-09-20",
    cost: `cost-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0020",
    assetId: "ASSETID-0020",
    technicianId: "TECHNICIANID-0020",
    scheduledDate: "2026-09-21",
    completedDate: "2026-09-21",
    cost: `cost-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0021",
    assetId: "ASSETID-0021",
    technicianId: "TECHNICIANID-0021",
    scheduledDate: "2026-09-22",
    completedDate: "2026-09-22",
    cost: `cost-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0022",
    assetId: "ASSETID-0022",
    technicianId: "TECHNICIANID-0022",
    scheduledDate: "2026-09-23",
    completedDate: "2026-09-23",
    cost: `cost-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0023",
    assetId: "ASSETID-0023",
    technicianId: "TECHNICIANID-0023",
    scheduledDate: "2026-09-24",
    completedDate: "2026-09-24",
    cost: `cost-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0024",
    assetId: "ASSETID-0024",
    technicianId: "TECHNICIANID-0024",
    scheduledDate: "2026-09-25",
    completedDate: "2026-09-25",
    cost: `cost-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0025",
    assetId: "ASSETID-0025",
    technicianId: "TECHNICIANID-0025",
    scheduledDate: "2026-09-26",
    completedDate: "2026-09-26",
    cost: `cost-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0026",
    assetId: "ASSETID-0026",
    technicianId: "TECHNICIANID-0026",
    scheduledDate: "2026-09-27",
    completedDate: "2026-09-27",
    cost: `cost-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0027",
    assetId: "ASSETID-0027",
    technicianId: "TECHNICIANID-0027",
    scheduledDate: "2026-09-28",
    completedDate: "2026-09-28",
    cost: `cost-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0028",
    assetId: "ASSETID-0028",
    technicianId: "TECHNICIANID-0028",
    scheduledDate: "2026-09-01",
    completedDate: "2026-09-01",
    cost: `cost-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0029",
    assetId: "ASSETID-0029",
    technicianId: "TECHNICIANID-0029",
    scheduledDate: "2026-09-02",
    completedDate: "2026-09-02",
    cost: `cost-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0030",
    assetId: "ASSETID-0030",
    technicianId: "TECHNICIANID-0030",
    scheduledDate: "2026-09-03",
    completedDate: "2026-09-03",
    cost: `cost-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0031",
    assetId: "ASSETID-0031",
    technicianId: "TECHNICIANID-0031",
    scheduledDate: "2026-09-04",
    completedDate: "2026-09-04",
    cost: `cost-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0032",
    assetId: "ASSETID-0032",
    technicianId: "TECHNICIANID-0032",
    scheduledDate: "2026-09-05",
    completedDate: "2026-09-05",
    cost: `cost-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0033",
    assetId: "ASSETID-0033",
    technicianId: "TECHNICIANID-0033",
    scheduledDate: "2026-09-06",
    completedDate: "2026-09-06",
    cost: `cost-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0034",
    assetId: "ASSETID-0034",
    technicianId: "TECHNICIANID-0034",
    scheduledDate: "2026-09-07",
    completedDate: "2026-09-07",
    cost: `cost-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0035",
    assetId: "ASSETID-0035",
    technicianId: "TECHNICIANID-0035",
    scheduledDate: "2026-09-08",
    completedDate: "2026-09-08",
    cost: `cost-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0036",
    assetId: "ASSETID-0036",
    technicianId: "TECHNICIANID-0036",
    scheduledDate: "2026-09-09",
    completedDate: "2026-09-09",
    cost: `cost-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0037",
    assetId: "ASSETID-0037",
    technicianId: "TECHNICIANID-0037",
    scheduledDate: "2026-09-10",
    completedDate: "2026-09-10",
    cost: `cost-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0038",
    assetId: "ASSETID-0038",
    technicianId: "TECHNICIANID-0038",
    scheduledDate: "2026-09-11",
    completedDate: "2026-09-11",
    cost: `cost-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0039",
    assetId: "ASSETID-0039",
    technicianId: "TECHNICIANID-0039",
    scheduledDate: "2026-09-12",
    completedDate: "2026-09-12",
    cost: `cost-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0040",
    assetId: "ASSETID-0040",
    technicianId: "TECHNICIANID-0040",
    scheduledDate: "2026-09-13",
    completedDate: "2026-09-13",
    cost: `cost-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0041",
    assetId: "ASSETID-0041",
    technicianId: "TECHNICIANID-0041",
    scheduledDate: "2026-09-14",
    completedDate: "2026-09-14",
    cost: `cost-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0042",
    assetId: "ASSETID-0042",
    technicianId: "TECHNICIANID-0042",
    scheduledDate: "2026-09-15",
    completedDate: "2026-09-15",
    cost: `cost-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0043",
    assetId: "ASSETID-0043",
    technicianId: "TECHNICIANID-0043",
    scheduledDate: "2026-09-16",
    completedDate: "2026-09-16",
    cost: `cost-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0044",
    assetId: "ASSETID-0044",
    technicianId: "TECHNICIANID-0044",
    scheduledDate: "2026-09-17",
    completedDate: "2026-09-17",
    cost: `cost-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0045",
    assetId: "ASSETID-0045",
    technicianId: "TECHNICIANID-0045",
    scheduledDate: "2026-09-18",
    completedDate: "2026-09-18",
    cost: `cost-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0046",
    assetId: "ASSETID-0046",
    technicianId: "TECHNICIANID-0046",
    scheduledDate: "2026-09-19",
    completedDate: "2026-09-19",
    cost: `cost-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0047",
    assetId: "ASSETID-0047",
    technicianId: "TECHNICIANID-0047",
    scheduledDate: "2026-09-20",
    completedDate: "2026-09-20",
    cost: `cost-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0048",
    assetId: "ASSETID-0048",
    technicianId: "TECHNICIANID-0048",
    scheduledDate: "2026-09-21",
    completedDate: "2026-09-21",
    cost: `cost-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0049",
    assetId: "ASSETID-0049",
    technicianId: "TECHNICIANID-0049",
    scheduledDate: "2026-09-22",
    completedDate: "2026-09-22",
    cost: `cost-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0050",
    assetId: "ASSETID-0050",
    technicianId: "TECHNICIANID-0050",
    scheduledDate: "2026-09-23",
    completedDate: "2026-09-23",
    cost: `cost-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0051",
    assetId: "ASSETID-0051",
    technicianId: "TECHNICIANID-0051",
    scheduledDate: "2026-09-24",
    completedDate: "2026-09-24",
    cost: `cost-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0052",
    assetId: "ASSETID-0052",
    technicianId: "TECHNICIANID-0052",
    scheduledDate: "2026-09-25",
    completedDate: "2026-09-25",
    cost: `cost-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0053",
    assetId: "ASSETID-0053",
    technicianId: "TECHNICIANID-0053",
    scheduledDate: "2026-09-26",
    completedDate: "2026-09-26",
    cost: `cost-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0054",
    assetId: "ASSETID-0054",
    technicianId: "TECHNICIANID-0054",
    scheduledDate: "2026-09-27",
    completedDate: "2026-09-27",
    cost: `cost-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0055",
    assetId: "ASSETID-0055",
    technicianId: "TECHNICIANID-0055",
    scheduledDate: "2026-09-28",
    completedDate: "2026-09-28",
    cost: `cost-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0056",
    assetId: "ASSETID-0056",
    technicianId: "TECHNICIANID-0056",
    scheduledDate: "2026-09-01",
    completedDate: "2026-09-01",
    cost: `cost-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0057",
    assetId: "ASSETID-0057",
    technicianId: "TECHNICIANID-0057",
    scheduledDate: "2026-09-02",
    completedDate: "2026-09-02",
    cost: `cost-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0058",
    assetId: "ASSETID-0058",
    technicianId: "TECHNICIANID-0058",
    scheduledDate: "2026-09-03",
    completedDate: "2026-09-03",
    cost: `cost-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0059",
    assetId: "ASSETID-0059",
    technicianId: "TECHNICIANID-0059",
    scheduledDate: "2026-09-04",
    completedDate: "2026-09-04",
    cost: `cost-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    maintenanceId: "MAINTENANCEID-0060",
    assetId: "ASSETID-0060",
    technicianId: "TECHNICIANID-0060",
    scheduledDate: "2026-09-05",
    completedDate: "2026-09-05",
    cost: `cost-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findMaintenanceById(records, id) {
  return records.find(record => record.maintenanceId === id) ?? null;
}
export function filterMaintenance(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchMaintenance(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortMaintenance(records, field = "maintenanceId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateMaintenance(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeMaintenance(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateMaintenance(records, id, patch = {}) {
  return records.map(record => record.maintenanceId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeMaintenance(records, id) {
  return records.filter(record => record.maintenanceId !== id);
}
export function upsertMaintenance(records, record) {
  const existing = findMaintenanceById(records, record.maintenanceId);
  return existing ? updateMaintenance(records, record.maintenanceId, record) : [...records, normalizeMaintenance(record)];
}
export function groupMaintenanceBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countMaintenanceBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupMaintenanceBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapMaintenanceToOptions(records, labelField = "assetId") {
  return records.map(record => ({ value: record.maintenanceId, label: String(record[labelField] ?? record.maintenanceId) }));
}
export function mergeMaintenanceLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.maintenanceId === record.maintenanceId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditMaintenanceChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateMaintenanceCompleteness(record = {}) {
  const required = ["maintenanceId", "assetId", "technicianId", "scheduledDate", "completedDate"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Maintenance(record = {}) {
  const score = [record.assetId, record.technicianId].filter(Boolean).length;
  return { rule: "maintenance-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Maintenance(record = {}) {
  const score = [record.technicianId, record.scheduledDate].filter(Boolean).length;
  return { rule: "maintenance-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Maintenance(record = {}) {
  const score = [record.scheduledDate, record.completedDate].filter(Boolean).length;
  return { rule: "maintenance-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Maintenance(record = {}) {
  const score = [record.completedDate, record.cost].filter(Boolean).length;
  return { rule: "maintenance-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Maintenance(record = {}) {
  const score = [record.cost, record.status].filter(Boolean).length;
  return { rule: "maintenance-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Maintenance(record = {}) {
  const score = [record.status, record.maintenanceId].filter(Boolean).length;
  return { rule: "maintenance-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Maintenance(record = {}) {
  const score = [record.maintenanceId, record.assetId].filter(Boolean).length;
  return { rule: "maintenance-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Maintenance(record = {}) {
  const score = [record.assetId, record.technicianId].filter(Boolean).length;
  return { rule: "maintenance-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Maintenance(record = {}) {
  const score = [record.technicianId, record.scheduledDate].filter(Boolean).length;
  return { rule: "maintenance-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Maintenance(record = {}) {
  const score = [record.scheduledDate, record.completedDate].filter(Boolean).length;
  return { rule: "maintenance-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Maintenance(record = {}) {
  const score = [record.completedDate, record.cost].filter(Boolean).length;
  return { rule: "maintenance-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Maintenance(record = {}) {
  const score = [record.cost, record.status].filter(Boolean).length;
  return { rule: "maintenance-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
