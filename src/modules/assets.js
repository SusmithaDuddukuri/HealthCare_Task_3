/** Assets domain service for VitaCare healthcare operations. */
export const AssetsFields = ["assetId", "name", "category", "serialNumber", "location", "purchaseDate", "status"];
export const AssetsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createAssets(input = {}) {
  const now = new Date().toISOString();
  return {
    assetId: input.assetId ?? null,
    name: input.name ?? null,
    category: input.category ?? null,
    serialNumber: input.serialNumber ?? null,
    location: input.location ?? null,
    purchaseDate: input.purchaseDate ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeAssets(record = {}) {
  const normalized = createAssets(record);
  if (typeof normalized.assetId === "string") normalized.assetId = normalized.assetId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.category === "string") normalized.category = normalized.category.trim();
  if (typeof normalized.serialNumber === "string") normalized.serialNumber = normalized.serialNumber.trim();
  if (typeof normalized.location === "string") normalized.location = normalized.location.trim();
  if (typeof normalized.purchaseDate === "string") normalized.purchaseDate = normalized.purchaseDate.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateAssets(record = {}) {
  const errors = {};
  if (record.assetId === null || record.assetId === undefined || record.assetId === "") errors.assetId = "assetId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.category === null || record.category === undefined || record.category === "") errors.category = "category is required";
  if (record.serialNumber === null || record.serialNumber === undefined || record.serialNumber === "") errors.serialNumber = "serialNumber is required";
  if (record.location === null || record.location === undefined || record.location === "") errors.location = "location is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleAssetsRecords = [
  {
    assetId: "ASSETID-0001",
    name: `name $1`,
    category: `category $1`,
    serialNumber: `serialNumber-$1`,
    location: `location-$1`,
    purchaseDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0002",
    name: `name $2`,
    category: `category $2`,
    serialNumber: `serialNumber-$2`,
    location: `location-$2`,
    purchaseDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0003",
    name: `name $3`,
    category: `category $3`,
    serialNumber: `serialNumber-$3`,
    location: `location-$3`,
    purchaseDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0004",
    name: `name $4`,
    category: `category $4`,
    serialNumber: `serialNumber-$4`,
    location: `location-$4`,
    purchaseDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0005",
    name: `name $5`,
    category: `category $5`,
    serialNumber: `serialNumber-$5`,
    location: `location-$5`,
    purchaseDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0006",
    name: `name $6`,
    category: `category $6`,
    serialNumber: `serialNumber-$6`,
    location: `location-$6`,
    purchaseDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0007",
    name: `name $7`,
    category: `category $7`,
    serialNumber: `serialNumber-$7`,
    location: `location-$7`,
    purchaseDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0008",
    name: `name $8`,
    category: `category $8`,
    serialNumber: `serialNumber-$8`,
    location: `location-$8`,
    purchaseDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0009",
    name: `name $9`,
    category: `category $9`,
    serialNumber: `serialNumber-$9`,
    location: `location-$9`,
    purchaseDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0010",
    name: `name $10`,
    category: `category $10`,
    serialNumber: `serialNumber-$10`,
    location: `location-$10`,
    purchaseDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0011",
    name: `name $11`,
    category: `category $11`,
    serialNumber: `serialNumber-$11`,
    location: `location-$11`,
    purchaseDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0012",
    name: `name $12`,
    category: `category $12`,
    serialNumber: `serialNumber-$12`,
    location: `location-$12`,
    purchaseDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0013",
    name: `name $13`,
    category: `category $13`,
    serialNumber: `serialNumber-$13`,
    location: `location-$13`,
    purchaseDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0014",
    name: `name $14`,
    category: `category $14`,
    serialNumber: `serialNumber-$14`,
    location: `location-$14`,
    purchaseDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0015",
    name: `name $15`,
    category: `category $15`,
    serialNumber: `serialNumber-$15`,
    location: `location-$15`,
    purchaseDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0016",
    name: `name $16`,
    category: `category $16`,
    serialNumber: `serialNumber-$16`,
    location: `location-$16`,
    purchaseDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0017",
    name: `name $17`,
    category: `category $17`,
    serialNumber: `serialNumber-$17`,
    location: `location-$17`,
    purchaseDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0018",
    name: `name $18`,
    category: `category $18`,
    serialNumber: `serialNumber-$18`,
    location: `location-$18`,
    purchaseDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0019",
    name: `name $19`,
    category: `category $19`,
    serialNumber: `serialNumber-$19`,
    location: `location-$19`,
    purchaseDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0020",
    name: `name $20`,
    category: `category $20`,
    serialNumber: `serialNumber-$20`,
    location: `location-$20`,
    purchaseDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0021",
    name: `name $21`,
    category: `category $21`,
    serialNumber: `serialNumber-$21`,
    location: `location-$21`,
    purchaseDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0022",
    name: `name $22`,
    category: `category $22`,
    serialNumber: `serialNumber-$22`,
    location: `location-$22`,
    purchaseDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0023",
    name: `name $23`,
    category: `category $23`,
    serialNumber: `serialNumber-$23`,
    location: `location-$23`,
    purchaseDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0024",
    name: `name $24`,
    category: `category $24`,
    serialNumber: `serialNumber-$24`,
    location: `location-$24`,
    purchaseDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0025",
    name: `name $25`,
    category: `category $25`,
    serialNumber: `serialNumber-$25`,
    location: `location-$25`,
    purchaseDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0026",
    name: `name $26`,
    category: `category $26`,
    serialNumber: `serialNumber-$26`,
    location: `location-$26`,
    purchaseDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0027",
    name: `name $27`,
    category: `category $27`,
    serialNumber: `serialNumber-$27`,
    location: `location-$27`,
    purchaseDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0028",
    name: `name $28`,
    category: `category $28`,
    serialNumber: `serialNumber-$28`,
    location: `location-$28`,
    purchaseDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0029",
    name: `name $29`,
    category: `category $29`,
    serialNumber: `serialNumber-$29`,
    location: `location-$29`,
    purchaseDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0030",
    name: `name $30`,
    category: `category $30`,
    serialNumber: `serialNumber-$30`,
    location: `location-$30`,
    purchaseDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0031",
    name: `name $31`,
    category: `category $31`,
    serialNumber: `serialNumber-$31`,
    location: `location-$31`,
    purchaseDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0032",
    name: `name $32`,
    category: `category $32`,
    serialNumber: `serialNumber-$32`,
    location: `location-$32`,
    purchaseDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0033",
    name: `name $33`,
    category: `category $33`,
    serialNumber: `serialNumber-$33`,
    location: `location-$33`,
    purchaseDate: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0034",
    name: `name $34`,
    category: `category $34`,
    serialNumber: `serialNumber-$34`,
    location: `location-$34`,
    purchaseDate: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0035",
    name: `name $35`,
    category: `category $35`,
    serialNumber: `serialNumber-$35`,
    location: `location-$35`,
    purchaseDate: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0036",
    name: `name $36`,
    category: `category $36`,
    serialNumber: `serialNumber-$36`,
    location: `location-$36`,
    purchaseDate: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0037",
    name: `name $37`,
    category: `category $37`,
    serialNumber: `serialNumber-$37`,
    location: `location-$37`,
    purchaseDate: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0038",
    name: `name $38`,
    category: `category $38`,
    serialNumber: `serialNumber-$38`,
    location: `location-$38`,
    purchaseDate: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0039",
    name: `name $39`,
    category: `category $39`,
    serialNumber: `serialNumber-$39`,
    location: `location-$39`,
    purchaseDate: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0040",
    name: `name $40`,
    category: `category $40`,
    serialNumber: `serialNumber-$40`,
    location: `location-$40`,
    purchaseDate: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0041",
    name: `name $41`,
    category: `category $41`,
    serialNumber: `serialNumber-$41`,
    location: `location-$41`,
    purchaseDate: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0042",
    name: `name $42`,
    category: `category $42`,
    serialNumber: `serialNumber-$42`,
    location: `location-$42`,
    purchaseDate: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0043",
    name: `name $43`,
    category: `category $43`,
    serialNumber: `serialNumber-$43`,
    location: `location-$43`,
    purchaseDate: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0044",
    name: `name $44`,
    category: `category $44`,
    serialNumber: `serialNumber-$44`,
    location: `location-$44`,
    purchaseDate: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0045",
    name: `name $45`,
    category: `category $45`,
    serialNumber: `serialNumber-$45`,
    location: `location-$45`,
    purchaseDate: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0046",
    name: `name $46`,
    category: `category $46`,
    serialNumber: `serialNumber-$46`,
    location: `location-$46`,
    purchaseDate: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0047",
    name: `name $47`,
    category: `category $47`,
    serialNumber: `serialNumber-$47`,
    location: `location-$47`,
    purchaseDate: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0048",
    name: `name $48`,
    category: `category $48`,
    serialNumber: `serialNumber-$48`,
    location: `location-$48`,
    purchaseDate: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0049",
    name: `name $49`,
    category: `category $49`,
    serialNumber: `serialNumber-$49`,
    location: `location-$49`,
    purchaseDate: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0050",
    name: `name $50`,
    category: `category $50`,
    serialNumber: `serialNumber-$50`,
    location: `location-$50`,
    purchaseDate: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0051",
    name: `name $51`,
    category: `category $51`,
    serialNumber: `serialNumber-$51`,
    location: `location-$51`,
    purchaseDate: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0052",
    name: `name $52`,
    category: `category $52`,
    serialNumber: `serialNumber-$52`,
    location: `location-$52`,
    purchaseDate: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0053",
    name: `name $53`,
    category: `category $53`,
    serialNumber: `serialNumber-$53`,
    location: `location-$53`,
    purchaseDate: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0054",
    name: `name $54`,
    category: `category $54`,
    serialNumber: `serialNumber-$54`,
    location: `location-$54`,
    purchaseDate: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0055",
    name: `name $55`,
    category: `category $55`,
    serialNumber: `serialNumber-$55`,
    location: `location-$55`,
    purchaseDate: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0056",
    name: `name $56`,
    category: `category $56`,
    serialNumber: `serialNumber-$56`,
    location: `location-$56`,
    purchaseDate: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0057",
    name: `name $57`,
    category: `category $57`,
    serialNumber: `serialNumber-$57`,
    location: `location-$57`,
    purchaseDate: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0058",
    name: `name $58`,
    category: `category $58`,
    serialNumber: `serialNumber-$58`,
    location: `location-$58`,
    purchaseDate: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0059",
    name: `name $59`,
    category: `category $59`,
    serialNumber: `serialNumber-$59`,
    location: `location-$59`,
    purchaseDate: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    assetId: "ASSETID-0060",
    name: `name $60`,
    category: `category $60`,
    serialNumber: `serialNumber-$60`,
    location: `location-$60`,
    purchaseDate: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findAssetsById(records, id) {
  return records.find(record => record.assetId === id) ?? null;
}
export function filterAssets(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchAssets(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortAssets(records, field = "assetId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateAssets(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeAssets(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateAssets(records, id, patch = {}) {
  return records.map(record => record.assetId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeAssets(records, id) {
  return records.filter(record => record.assetId !== id);
}
export function upsertAssets(records, record) {
  const existing = findAssetsById(records, record.assetId);
  return existing ? updateAssets(records, record.assetId, record) : [...records, normalizeAssets(record)];
}
export function groupAssetsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countAssetsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupAssetsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapAssetsToOptions(records, labelField = "name") {
  return records.map(record => ({ value: record.assetId, label: String(record[labelField] ?? record.assetId) }));
}
export function mergeAssetsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.assetId === record.assetId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditAssetsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateAssetsCompleteness(record = {}) {
  const required = ["assetId", "name", "category", "serialNumber", "location"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Assets(record = {}) {
  const score = [record.name, record.category].filter(Boolean).length;
  return { rule: "assets-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Assets(record = {}) {
  const score = [record.category, record.serialNumber].filter(Boolean).length;
  return { rule: "assets-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Assets(record = {}) {
  const score = [record.serialNumber, record.location].filter(Boolean).length;
  return { rule: "assets-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Assets(record = {}) {
  const score = [record.location, record.purchaseDate].filter(Boolean).length;
  return { rule: "assets-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Assets(record = {}) {
  const score = [record.purchaseDate, record.status].filter(Boolean).length;
  return { rule: "assets-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Assets(record = {}) {
  const score = [record.status, record.assetId].filter(Boolean).length;
  return { rule: "assets-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Assets(record = {}) {
  const score = [record.assetId, record.name].filter(Boolean).length;
  return { rule: "assets-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Assets(record = {}) {
  const score = [record.name, record.category].filter(Boolean).length;
  return { rule: "assets-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Assets(record = {}) {
  const score = [record.category, record.serialNumber].filter(Boolean).length;
  return { rule: "assets-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Assets(record = {}) {
  const score = [record.serialNumber, record.location].filter(Boolean).length;
  return { rule: "assets-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Assets(record = {}) {
  const score = [record.location, record.purchaseDate].filter(Boolean).length;
  return { rule: "assets-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Assets(record = {}) {
  const score = [record.purchaseDate, record.status].filter(Boolean).length;
  return { rule: "assets-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
