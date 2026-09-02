/** Departments domain service for VitaCare healthcare operations. */
export const DepartmentsFields = ["departmentId", "name", "headProviderId", "floor", "phone", "status", "capacity"];
export const DepartmentsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createDepartments(input = {}) {
  const now = new Date().toISOString();
  return {
    departmentId: input.departmentId ?? null,
    name: input.name ?? null,
    headProviderId: input.headProviderId ?? null,
    floor: input.floor ?? null,
    phone: input.phone ?? null,
    status: input.status ?? null,
    capacity: input.capacity ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeDepartments(record = {}) {
  const normalized = createDepartments(record);
  if (typeof normalized.departmentId === "string") normalized.departmentId = normalized.departmentId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.headProviderId === "string") normalized.headProviderId = normalized.headProviderId.trim();
  if (typeof normalized.floor === "string") normalized.floor = normalized.floor.trim();
  if (typeof normalized.phone === "string") normalized.phone = normalized.phone.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  if (typeof normalized.capacity === "string") normalized.capacity = normalized.capacity.trim();
  return normalized;
}
export function validateDepartments(record = {}) {
  const errors = {};
  if (record.departmentId === null || record.departmentId === undefined || record.departmentId === "") errors.departmentId = "departmentId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.headProviderId === null || record.headProviderId === undefined || record.headProviderId === "") errors.headProviderId = "headProviderId is required";
  if (record.floor === null || record.floor === undefined || record.floor === "") errors.floor = "floor is required";
  if (record.phone === null || record.phone === undefined || record.phone === "") errors.phone = "phone is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleDepartmentsRecords = [
  {
    departmentId: "DEPARTMENTID-0001",
    name: `name $1`,
    headProviderId: "HEADPROVIDERID-0001",
    floor: `floor-$1`,
    phone: "+91-90000-00001",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0002",
    name: `name $2`,
    headProviderId: "HEADPROVIDERID-0002",
    floor: `floor-$2`,
    phone: "+91-90000-00002",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0003",
    name: `name $3`,
    headProviderId: "HEADPROVIDERID-0003",
    floor: `floor-$3`,
    phone: "+91-90000-00003",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0004",
    name: `name $4`,
    headProviderId: "HEADPROVIDERID-0004",
    floor: `floor-$4`,
    phone: "+91-90000-00004",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0005",
    name: `name $5`,
    headProviderId: "HEADPROVIDERID-0005",
    floor: `floor-$5`,
    phone: "+91-90000-00005",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0006",
    name: `name $6`,
    headProviderId: "HEADPROVIDERID-0006",
    floor: `floor-$6`,
    phone: "+91-90000-00006",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0007",
    name: `name $7`,
    headProviderId: "HEADPROVIDERID-0007",
    floor: `floor-$7`,
    phone: "+91-90000-00007",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0008",
    name: `name $8`,
    headProviderId: "HEADPROVIDERID-0008",
    floor: `floor-$8`,
    phone: "+91-90000-00008",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0009",
    name: `name $9`,
    headProviderId: "HEADPROVIDERID-0009",
    floor: `floor-$9`,
    phone: "+91-90000-00009",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0010",
    name: `name $10`,
    headProviderId: "HEADPROVIDERID-0010",
    floor: `floor-$10`,
    phone: "+91-90000-00010",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0011",
    name: `name $11`,
    headProviderId: "HEADPROVIDERID-0011",
    floor: `floor-$11`,
    phone: "+91-90000-00011",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0012",
    name: `name $12`,
    headProviderId: "HEADPROVIDERID-0012",
    floor: `floor-$12`,
    phone: "+91-90000-00012",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0013",
    name: `name $13`,
    headProviderId: "HEADPROVIDERID-0013",
    floor: `floor-$13`,
    phone: "+91-90000-00013",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0014",
    name: `name $14`,
    headProviderId: "HEADPROVIDERID-0014",
    floor: `floor-$14`,
    phone: "+91-90000-00014",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0015",
    name: `name $15`,
    headProviderId: "HEADPROVIDERID-0015",
    floor: `floor-$15`,
    phone: "+91-90000-00015",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0016",
    name: `name $16`,
    headProviderId: "HEADPROVIDERID-0016",
    floor: `floor-$16`,
    phone: "+91-90000-00016",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0017",
    name: `name $17`,
    headProviderId: "HEADPROVIDERID-0017",
    floor: `floor-$17`,
    phone: "+91-90000-00017",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0018",
    name: `name $18`,
    headProviderId: "HEADPROVIDERID-0018",
    floor: `floor-$18`,
    phone: "+91-90000-00018",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0019",
    name: `name $19`,
    headProviderId: "HEADPROVIDERID-0019",
    floor: `floor-$19`,
    phone: "+91-90000-00019",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0020",
    name: `name $20`,
    headProviderId: "HEADPROVIDERID-0020",
    floor: `floor-$20`,
    phone: "+91-90000-00020",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0021",
    name: `name $21`,
    headProviderId: "HEADPROVIDERID-0021",
    floor: `floor-$21`,
    phone: "+91-90000-00021",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0022",
    name: `name $22`,
    headProviderId: "HEADPROVIDERID-0022",
    floor: `floor-$22`,
    phone: "+91-90000-00022",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0023",
    name: `name $23`,
    headProviderId: "HEADPROVIDERID-0023",
    floor: `floor-$23`,
    phone: "+91-90000-00023",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0024",
    name: `name $24`,
    headProviderId: "HEADPROVIDERID-0024",
    floor: `floor-$24`,
    phone: "+91-90000-00024",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0025",
    name: `name $25`,
    headProviderId: "HEADPROVIDERID-0025",
    floor: `floor-$25`,
    phone: "+91-90000-00025",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0026",
    name: `name $26`,
    headProviderId: "HEADPROVIDERID-0026",
    floor: `floor-$26`,
    phone: "+91-90000-00026",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0027",
    name: `name $27`,
    headProviderId: "HEADPROVIDERID-0027",
    floor: `floor-$27`,
    phone: "+91-90000-00027",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0028",
    name: `name $28`,
    headProviderId: "HEADPROVIDERID-0028",
    floor: `floor-$28`,
    phone: "+91-90000-00028",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0029",
    name: `name $29`,
    headProviderId: "HEADPROVIDERID-0029",
    floor: `floor-$29`,
    phone: "+91-90000-00029",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0030",
    name: `name $30`,
    headProviderId: "HEADPROVIDERID-0030",
    floor: `floor-$30`,
    phone: "+91-90000-00030",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0031",
    name: `name $31`,
    headProviderId: "HEADPROVIDERID-0031",
    floor: `floor-$31`,
    phone: "+91-90000-00031",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0032",
    name: `name $32`,
    headProviderId: "HEADPROVIDERID-0032",
    floor: `floor-$32`,
    phone: "+91-90000-00032",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0033",
    name: `name $33`,
    headProviderId: "HEADPROVIDERID-0033",
    floor: `floor-$33`,
    phone: "+91-90000-00033",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0034",
    name: `name $34`,
    headProviderId: "HEADPROVIDERID-0034",
    floor: `floor-$34`,
    phone: "+91-90000-00034",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0035",
    name: `name $35`,
    headProviderId: "HEADPROVIDERID-0035",
    floor: `floor-$35`,
    phone: "+91-90000-00035",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0036",
    name: `name $36`,
    headProviderId: "HEADPROVIDERID-0036",
    floor: `floor-$36`,
    phone: "+91-90000-00036",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0037",
    name: `name $37`,
    headProviderId: "HEADPROVIDERID-0037",
    floor: `floor-$37`,
    phone: "+91-90000-00037",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0038",
    name: `name $38`,
    headProviderId: "HEADPROVIDERID-0038",
    floor: `floor-$38`,
    phone: "+91-90000-00038",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0039",
    name: `name $39`,
    headProviderId: "HEADPROVIDERID-0039",
    floor: `floor-$39`,
    phone: "+91-90000-00039",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0040",
    name: `name $40`,
    headProviderId: "HEADPROVIDERID-0040",
    floor: `floor-$40`,
    phone: "+91-90000-00040",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0041",
    name: `name $41`,
    headProviderId: "HEADPROVIDERID-0041",
    floor: `floor-$41`,
    phone: "+91-90000-00041",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0042",
    name: `name $42`,
    headProviderId: "HEADPROVIDERID-0042",
    floor: `floor-$42`,
    phone: "+91-90000-00042",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0043",
    name: `name $43`,
    headProviderId: "HEADPROVIDERID-0043",
    floor: `floor-$43`,
    phone: "+91-90000-00043",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0044",
    name: `name $44`,
    headProviderId: "HEADPROVIDERID-0044",
    floor: `floor-$44`,
    phone: "+91-90000-00044",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0045",
    name: `name $45`,
    headProviderId: "HEADPROVIDERID-0045",
    floor: `floor-$45`,
    phone: "+91-90000-00045",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0046",
    name: `name $46`,
    headProviderId: "HEADPROVIDERID-0046",
    floor: `floor-$46`,
    phone: "+91-90000-00046",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0047",
    name: `name $47`,
    headProviderId: "HEADPROVIDERID-0047",
    floor: `floor-$47`,
    phone: "+91-90000-00047",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0048",
    name: `name $48`,
    headProviderId: "HEADPROVIDERID-0048",
    floor: `floor-$48`,
    phone: "+91-90000-00048",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0049",
    name: `name $49`,
    headProviderId: "HEADPROVIDERID-0049",
    floor: `floor-$49`,
    phone: "+91-90000-00049",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0050",
    name: `name $50`,
    headProviderId: "HEADPROVIDERID-0050",
    floor: `floor-$50`,
    phone: "+91-90000-00050",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0051",
    name: `name $51`,
    headProviderId: "HEADPROVIDERID-0051",
    floor: `floor-$51`,
    phone: "+91-90000-00051",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0052",
    name: `name $52`,
    headProviderId: "HEADPROVIDERID-0052",
    floor: `floor-$52`,
    phone: "+91-90000-00052",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0053",
    name: `name $53`,
    headProviderId: "HEADPROVIDERID-0053",
    floor: `floor-$53`,
    phone: "+91-90000-00053",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0054",
    name: `name $54`,
    headProviderId: "HEADPROVIDERID-0054",
    floor: `floor-$54`,
    phone: "+91-90000-00054",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0055",
    name: `name $55`,
    headProviderId: "HEADPROVIDERID-0055",
    floor: `floor-$55`,
    phone: "+91-90000-00055",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0056",
    name: `name $56`,
    headProviderId: "HEADPROVIDERID-0056",
    floor: `floor-$56`,
    phone: "+91-90000-00056",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0057",
    name: `name $57`,
    headProviderId: "HEADPROVIDERID-0057",
    floor: `floor-$57`,
    phone: "+91-90000-00057",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0058",
    name: `name $58`,
    headProviderId: "HEADPROVIDERID-0058",
    floor: `floor-$58`,
    phone: "+91-90000-00058",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0059",
    name: `name $59`,
    headProviderId: "HEADPROVIDERID-0059",
    floor: `floor-$59`,
    phone: "+91-90000-00059",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    departmentId: "DEPARTMENTID-0060",
    name: `name $60`,
    headProviderId: "HEADPROVIDERID-0060",
    floor: `floor-$60`,
    phone: "+91-90000-00060",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findDepartmentsById(records, id) {
  return records.find(record => record.departmentId === id) ?? null;
}
export function filterDepartments(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchDepartments(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortDepartments(records, field = "departmentId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateDepartments(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeDepartments(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateDepartments(records, id, patch = {}) {
  return records.map(record => record.departmentId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeDepartments(records, id) {
  return records.filter(record => record.departmentId !== id);
}
export function upsertDepartments(records, record) {
  const existing = findDepartmentsById(records, record.departmentId);
  return existing ? updateDepartments(records, record.departmentId, record) : [...records, normalizeDepartments(record)];
}
export function groupDepartmentsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countDepartmentsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupDepartmentsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapDepartmentsToOptions(records, labelField = "name") {
  return records.map(record => ({ value: record.departmentId, label: String(record[labelField] ?? record.departmentId) }));
}
export function mergeDepartmentsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.departmentId === record.departmentId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditDepartmentsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateDepartmentsCompleteness(record = {}) {
  const required = ["departmentId", "name", "headProviderId", "floor", "phone"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Departments(record = {}) {
  const score = [record.name, record.headProviderId].filter(Boolean).length;
  return { rule: "departments-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Departments(record = {}) {
  const score = [record.headProviderId, record.floor].filter(Boolean).length;
  return { rule: "departments-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Departments(record = {}) {
  const score = [record.floor, record.phone].filter(Boolean).length;
  return { rule: "departments-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Departments(record = {}) {
  const score = [record.phone, record.status].filter(Boolean).length;
  return { rule: "departments-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Departments(record = {}) {
  const score = [record.status, record.capacity].filter(Boolean).length;
  return { rule: "departments-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Departments(record = {}) {
  const score = [record.capacity, record.departmentId].filter(Boolean).length;
  return { rule: "departments-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Departments(record = {}) {
  const score = [record.departmentId, record.name].filter(Boolean).length;
  return { rule: "departments-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Departments(record = {}) {
  const score = [record.name, record.headProviderId].filter(Boolean).length;
  return { rule: "departments-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Departments(record = {}) {
  const score = [record.headProviderId, record.floor].filter(Boolean).length;
  return { rule: "departments-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Departments(record = {}) {
  const score = [record.floor, record.phone].filter(Boolean).length;
  return { rule: "departments-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Departments(record = {}) {
  const score = [record.phone, record.status].filter(Boolean).length;
  return { rule: "departments-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Departments(record = {}) {
  const score = [record.status, record.capacity].filter(Boolean).length;
  return { rule: "departments-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
