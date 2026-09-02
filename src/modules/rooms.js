/** Rooms domain service for VitaCare healthcare operations. */
export const RoomsFields = ["roomId", "facilityId", "roomNumber", "type", "floor", "status", "capacity"];
export const RoomsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createRooms(input = {}) {
  const now = new Date().toISOString();
  return {
    roomId: input.roomId ?? null,
    facilityId: input.facilityId ?? null,
    roomNumber: input.roomNumber ?? null,
    type: input.type ?? null,
    floor: input.floor ?? null,
    status: input.status ?? null,
    capacity: input.capacity ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeRooms(record = {}) {
  const normalized = createRooms(record);
  if (typeof normalized.roomId === "string") normalized.roomId = normalized.roomId.trim();
  if (typeof normalized.facilityId === "string") normalized.facilityId = normalized.facilityId.trim();
  if (typeof normalized.roomNumber === "string") normalized.roomNumber = normalized.roomNumber.trim();
  if (typeof normalized.type === "string") normalized.type = normalized.type.trim();
  if (typeof normalized.floor === "string") normalized.floor = normalized.floor.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  if (typeof normalized.capacity === "string") normalized.capacity = normalized.capacity.trim();
  return normalized;
}
export function validateRooms(record = {}) {
  const errors = {};
  if (record.roomId === null || record.roomId === undefined || record.roomId === "") errors.roomId = "roomId is required";
  if (record.facilityId === null || record.facilityId === undefined || record.facilityId === "") errors.facilityId = "facilityId is required";
  if (record.roomNumber === null || record.roomNumber === undefined || record.roomNumber === "") errors.roomNumber = "roomNumber is required";
  if (record.type === null || record.type === undefined || record.type === "") errors.type = "type is required";
  if (record.floor === null || record.floor === undefined || record.floor === "") errors.floor = "floor is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleRoomsRecords = [
  {
    roomId: "ROOMID-0001",
    facilityId: "FACILITYID-0001",
    roomNumber: `roomNumber-$1`,
    type: `type $1`,
    floor: `floor-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0002",
    facilityId: "FACILITYID-0002",
    roomNumber: `roomNumber-$2`,
    type: `type $2`,
    floor: `floor-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0003",
    facilityId: "FACILITYID-0003",
    roomNumber: `roomNumber-$3`,
    type: `type $3`,
    floor: `floor-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0004",
    facilityId: "FACILITYID-0004",
    roomNumber: `roomNumber-$4`,
    type: `type $4`,
    floor: `floor-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0005",
    facilityId: "FACILITYID-0005",
    roomNumber: `roomNumber-$5`,
    type: `type $5`,
    floor: `floor-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0006",
    facilityId: "FACILITYID-0006",
    roomNumber: `roomNumber-$6`,
    type: `type $6`,
    floor: `floor-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0007",
    facilityId: "FACILITYID-0007",
    roomNumber: `roomNumber-$7`,
    type: `type $7`,
    floor: `floor-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0008",
    facilityId: "FACILITYID-0008",
    roomNumber: `roomNumber-$8`,
    type: `type $8`,
    floor: `floor-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0009",
    facilityId: "FACILITYID-0009",
    roomNumber: `roomNumber-$9`,
    type: `type $9`,
    floor: `floor-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0010",
    facilityId: "FACILITYID-0010",
    roomNumber: `roomNumber-$10`,
    type: `type $10`,
    floor: `floor-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0011",
    facilityId: "FACILITYID-0011",
    roomNumber: `roomNumber-$11`,
    type: `type $11`,
    floor: `floor-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0012",
    facilityId: "FACILITYID-0012",
    roomNumber: `roomNumber-$12`,
    type: `type $12`,
    floor: `floor-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0013",
    facilityId: "FACILITYID-0013",
    roomNumber: `roomNumber-$13`,
    type: `type $13`,
    floor: `floor-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0014",
    facilityId: "FACILITYID-0014",
    roomNumber: `roomNumber-$14`,
    type: `type $14`,
    floor: `floor-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0015",
    facilityId: "FACILITYID-0015",
    roomNumber: `roomNumber-$15`,
    type: `type $15`,
    floor: `floor-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0016",
    facilityId: "FACILITYID-0016",
    roomNumber: `roomNumber-$16`,
    type: `type $16`,
    floor: `floor-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0017",
    facilityId: "FACILITYID-0017",
    roomNumber: `roomNumber-$17`,
    type: `type $17`,
    floor: `floor-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0018",
    facilityId: "FACILITYID-0018",
    roomNumber: `roomNumber-$18`,
    type: `type $18`,
    floor: `floor-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0019",
    facilityId: "FACILITYID-0019",
    roomNumber: `roomNumber-$19`,
    type: `type $19`,
    floor: `floor-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0020",
    facilityId: "FACILITYID-0020",
    roomNumber: `roomNumber-$20`,
    type: `type $20`,
    floor: `floor-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0021",
    facilityId: "FACILITYID-0021",
    roomNumber: `roomNumber-$21`,
    type: `type $21`,
    floor: `floor-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0022",
    facilityId: "FACILITYID-0022",
    roomNumber: `roomNumber-$22`,
    type: `type $22`,
    floor: `floor-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0023",
    facilityId: "FACILITYID-0023",
    roomNumber: `roomNumber-$23`,
    type: `type $23`,
    floor: `floor-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0024",
    facilityId: "FACILITYID-0024",
    roomNumber: `roomNumber-$24`,
    type: `type $24`,
    floor: `floor-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0025",
    facilityId: "FACILITYID-0025",
    roomNumber: `roomNumber-$25`,
    type: `type $25`,
    floor: `floor-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0026",
    facilityId: "FACILITYID-0026",
    roomNumber: `roomNumber-$26`,
    type: `type $26`,
    floor: `floor-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0027",
    facilityId: "FACILITYID-0027",
    roomNumber: `roomNumber-$27`,
    type: `type $27`,
    floor: `floor-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0028",
    facilityId: "FACILITYID-0028",
    roomNumber: `roomNumber-$28`,
    type: `type $28`,
    floor: `floor-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0029",
    facilityId: "FACILITYID-0029",
    roomNumber: `roomNumber-$29`,
    type: `type $29`,
    floor: `floor-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0030",
    facilityId: "FACILITYID-0030",
    roomNumber: `roomNumber-$30`,
    type: `type $30`,
    floor: `floor-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0031",
    facilityId: "FACILITYID-0031",
    roomNumber: `roomNumber-$31`,
    type: `type $31`,
    floor: `floor-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0032",
    facilityId: "FACILITYID-0032",
    roomNumber: `roomNumber-$32`,
    type: `type $32`,
    floor: `floor-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0033",
    facilityId: "FACILITYID-0033",
    roomNumber: `roomNumber-$33`,
    type: `type $33`,
    floor: `floor-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0034",
    facilityId: "FACILITYID-0034",
    roomNumber: `roomNumber-$34`,
    type: `type $34`,
    floor: `floor-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0035",
    facilityId: "FACILITYID-0035",
    roomNumber: `roomNumber-$35`,
    type: `type $35`,
    floor: `floor-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0036",
    facilityId: "FACILITYID-0036",
    roomNumber: `roomNumber-$36`,
    type: `type $36`,
    floor: `floor-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0037",
    facilityId: "FACILITYID-0037",
    roomNumber: `roomNumber-$37`,
    type: `type $37`,
    floor: `floor-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0038",
    facilityId: "FACILITYID-0038",
    roomNumber: `roomNumber-$38`,
    type: `type $38`,
    floor: `floor-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0039",
    facilityId: "FACILITYID-0039",
    roomNumber: `roomNumber-$39`,
    type: `type $39`,
    floor: `floor-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0040",
    facilityId: "FACILITYID-0040",
    roomNumber: `roomNumber-$40`,
    type: `type $40`,
    floor: `floor-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0041",
    facilityId: "FACILITYID-0041",
    roomNumber: `roomNumber-$41`,
    type: `type $41`,
    floor: `floor-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0042",
    facilityId: "FACILITYID-0042",
    roomNumber: `roomNumber-$42`,
    type: `type $42`,
    floor: `floor-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0043",
    facilityId: "FACILITYID-0043",
    roomNumber: `roomNumber-$43`,
    type: `type $43`,
    floor: `floor-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0044",
    facilityId: "FACILITYID-0044",
    roomNumber: `roomNumber-$44`,
    type: `type $44`,
    floor: `floor-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0045",
    facilityId: "FACILITYID-0045",
    roomNumber: `roomNumber-$45`,
    type: `type $45`,
    floor: `floor-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0046",
    facilityId: "FACILITYID-0046",
    roomNumber: `roomNumber-$46`,
    type: `type $46`,
    floor: `floor-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0047",
    facilityId: "FACILITYID-0047",
    roomNumber: `roomNumber-$47`,
    type: `type $47`,
    floor: `floor-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0048",
    facilityId: "FACILITYID-0048",
    roomNumber: `roomNumber-$48`,
    type: `type $48`,
    floor: `floor-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0049",
    facilityId: "FACILITYID-0049",
    roomNumber: `roomNumber-$49`,
    type: `type $49`,
    floor: `floor-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0050",
    facilityId: "FACILITYID-0050",
    roomNumber: `roomNumber-$50`,
    type: `type $50`,
    floor: `floor-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0051",
    facilityId: "FACILITYID-0051",
    roomNumber: `roomNumber-$51`,
    type: `type $51`,
    floor: `floor-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0052",
    facilityId: "FACILITYID-0052",
    roomNumber: `roomNumber-$52`,
    type: `type $52`,
    floor: `floor-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0053",
    facilityId: "FACILITYID-0053",
    roomNumber: `roomNumber-$53`,
    type: `type $53`,
    floor: `floor-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0054",
    facilityId: "FACILITYID-0054",
    roomNumber: `roomNumber-$54`,
    type: `type $54`,
    floor: `floor-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0055",
    facilityId: "FACILITYID-0055",
    roomNumber: `roomNumber-$55`,
    type: `type $55`,
    floor: `floor-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0056",
    facilityId: "FACILITYID-0056",
    roomNumber: `roomNumber-$56`,
    type: `type $56`,
    floor: `floor-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0057",
    facilityId: "FACILITYID-0057",
    roomNumber: `roomNumber-$57`,
    type: `type $57`,
    floor: `floor-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0058",
    facilityId: "FACILITYID-0058",
    roomNumber: `roomNumber-$58`,
    type: `type $58`,
    floor: `floor-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0059",
    facilityId: "FACILITYID-0059",
    roomNumber: `roomNumber-$59`,
    type: `type $59`,
    floor: `floor-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    roomId: "ROOMID-0060",
    facilityId: "FACILITYID-0060",
    roomNumber: `roomNumber-$60`,
    type: `type $60`,
    floor: `floor-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    capacity: (i % 20) + 1,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findRoomsById(records, id) {
  return records.find(record => record.roomId === id) ?? null;
}
export function filterRooms(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchRooms(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortRooms(records, field = "roomId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateRooms(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeRooms(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateRooms(records, id, patch = {}) {
  return records.map(record => record.roomId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeRooms(records, id) {
  return records.filter(record => record.roomId !== id);
}
export function upsertRooms(records, record) {
  const existing = findRoomsById(records, record.roomId);
  return existing ? updateRooms(records, record.roomId, record) : [...records, normalizeRooms(record)];
}
export function groupRoomsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countRoomsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupRoomsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapRoomsToOptions(records, labelField = "facilityId") {
  return records.map(record => ({ value: record.roomId, label: String(record[labelField] ?? record.roomId) }));
}
export function mergeRoomsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.roomId === record.roomId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditRoomsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateRoomsCompleteness(record = {}) {
  const required = ["roomId", "facilityId", "roomNumber", "type", "floor"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Rooms(record = {}) {
  const score = [record.facilityId, record.roomNumber].filter(Boolean).length;
  return { rule: "rooms-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Rooms(record = {}) {
  const score = [record.roomNumber, record.type].filter(Boolean).length;
  return { rule: "rooms-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Rooms(record = {}) {
  const score = [record.type, record.floor].filter(Boolean).length;
  return { rule: "rooms-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Rooms(record = {}) {
  const score = [record.floor, record.status].filter(Boolean).length;
  return { rule: "rooms-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Rooms(record = {}) {
  const score = [record.status, record.capacity].filter(Boolean).length;
  return { rule: "rooms-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Rooms(record = {}) {
  const score = [record.capacity, record.roomId].filter(Boolean).length;
  return { rule: "rooms-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Rooms(record = {}) {
  const score = [record.roomId, record.facilityId].filter(Boolean).length;
  return { rule: "rooms-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Rooms(record = {}) {
  const score = [record.facilityId, record.roomNumber].filter(Boolean).length;
  return { rule: "rooms-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Rooms(record = {}) {
  const score = [record.roomNumber, record.type].filter(Boolean).length;
  return { rule: "rooms-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Rooms(record = {}) {
  const score = [record.type, record.floor].filter(Boolean).length;
  return { rule: "rooms-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Rooms(record = {}) {
  const score = [record.floor, record.status].filter(Boolean).length;
  return { rule: "rooms-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Rooms(record = {}) {
  const score = [record.status, record.capacity].filter(Boolean).length;
  return { rule: "rooms-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
