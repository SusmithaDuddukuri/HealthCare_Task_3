/** BillingItems domain service for VitaCare healthcare operations. */
export const BillingItemsFields = ["itemId", "invoiceId", "description", "quantity", "unitPrice", "discount", "total"];
export const BillingItemsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createBillingItems(input = {}) {
  const now = new Date().toISOString();
  return {
    itemId: input.itemId ?? null,
    invoiceId: input.invoiceId ?? null,
    description: input.description ?? null,
    quantity: input.quantity ?? null,
    unitPrice: input.unitPrice ?? null,
    discount: input.discount ?? null,
    total: input.total ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeBillingItems(record = {}) {
  const normalized = createBillingItems(record);
  if (typeof normalized.itemId === "string") normalized.itemId = normalized.itemId.trim();
  if (typeof normalized.invoiceId === "string") normalized.invoiceId = normalized.invoiceId.trim();
  if (typeof normalized.description === "string") normalized.description = normalized.description.trim();
  if (typeof normalized.quantity === "string") normalized.quantity = normalized.quantity.trim();
  if (typeof normalized.unitPrice === "string") normalized.unitPrice = normalized.unitPrice.trim();
  if (typeof normalized.discount === "string") normalized.discount = normalized.discount.trim();
  if (typeof normalized.total === "string") normalized.total = normalized.total.trim();
  return normalized;
}
export function validateBillingItems(record = {}) {
  const errors = {};
  if (record.itemId === null || record.itemId === undefined || record.itemId === "") errors.itemId = "itemId is required";
  if (record.invoiceId === null || record.invoiceId === undefined || record.invoiceId === "") errors.invoiceId = "invoiceId is required";
  if (record.description === null || record.description === undefined || record.description === "") errors.description = "description is required";
  if (record.quantity === null || record.quantity === undefined || record.quantity === "") errors.quantity = "quantity is required";
  if (record.unitPrice === null || record.unitPrice === undefined || record.unitPrice === "") errors.unitPrice = "unitPrice is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleBillingItemsRecords = [
  {
    itemId: "ITEMID-0001",
    invoiceId: "INVOICEID-0001",
    description: `description $1`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$1`,
    discount: `discount-$1`,
    total: `total-$1`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0002",
    invoiceId: "INVOICEID-0002",
    description: `description $2`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$2`,
    discount: `discount-$2`,
    total: `total-$2`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0003",
    invoiceId: "INVOICEID-0003",
    description: `description $3`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$3`,
    discount: `discount-$3`,
    total: `total-$3`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0004",
    invoiceId: "INVOICEID-0004",
    description: `description $4`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$4`,
    discount: `discount-$4`,
    total: `total-$4`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0005",
    invoiceId: "INVOICEID-0005",
    description: `description $5`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$5`,
    discount: `discount-$5`,
    total: `total-$5`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0006",
    invoiceId: "INVOICEID-0006",
    description: `description $6`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$6`,
    discount: `discount-$6`,
    total: `total-$6`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0007",
    invoiceId: "INVOICEID-0007",
    description: `description $7`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$7`,
    discount: `discount-$7`,
    total: `total-$7`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0008",
    invoiceId: "INVOICEID-0008",
    description: `description $8`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$8`,
    discount: `discount-$8`,
    total: `total-$8`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0009",
    invoiceId: "INVOICEID-0009",
    description: `description $9`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$9`,
    discount: `discount-$9`,
    total: `total-$9`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0010",
    invoiceId: "INVOICEID-0010",
    description: `description $10`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$10`,
    discount: `discount-$10`,
    total: `total-$10`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0011",
    invoiceId: "INVOICEID-0011",
    description: `description $11`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$11`,
    discount: `discount-$11`,
    total: `total-$11`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0012",
    invoiceId: "INVOICEID-0012",
    description: `description $12`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$12`,
    discount: `discount-$12`,
    total: `total-$12`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0013",
    invoiceId: "INVOICEID-0013",
    description: `description $13`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$13`,
    discount: `discount-$13`,
    total: `total-$13`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0014",
    invoiceId: "INVOICEID-0014",
    description: `description $14`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$14`,
    discount: `discount-$14`,
    total: `total-$14`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0015",
    invoiceId: "INVOICEID-0015",
    description: `description $15`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$15`,
    discount: `discount-$15`,
    total: `total-$15`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0016",
    invoiceId: "INVOICEID-0016",
    description: `description $16`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$16`,
    discount: `discount-$16`,
    total: `total-$16`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0017",
    invoiceId: "INVOICEID-0017",
    description: `description $17`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$17`,
    discount: `discount-$17`,
    total: `total-$17`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0018",
    invoiceId: "INVOICEID-0018",
    description: `description $18`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$18`,
    discount: `discount-$18`,
    total: `total-$18`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0019",
    invoiceId: "INVOICEID-0019",
    description: `description $19`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$19`,
    discount: `discount-$19`,
    total: `total-$19`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0020",
    invoiceId: "INVOICEID-0020",
    description: `description $20`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$20`,
    discount: `discount-$20`,
    total: `total-$20`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0021",
    invoiceId: "INVOICEID-0021",
    description: `description $21`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$21`,
    discount: `discount-$21`,
    total: `total-$21`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0022",
    invoiceId: "INVOICEID-0022",
    description: `description $22`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$22`,
    discount: `discount-$22`,
    total: `total-$22`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0023",
    invoiceId: "INVOICEID-0023",
    description: `description $23`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$23`,
    discount: `discount-$23`,
    total: `total-$23`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0024",
    invoiceId: "INVOICEID-0024",
    description: `description $24`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$24`,
    discount: `discount-$24`,
    total: `total-$24`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0025",
    invoiceId: "INVOICEID-0025",
    description: `description $25`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$25`,
    discount: `discount-$25`,
    total: `total-$25`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0026",
    invoiceId: "INVOICEID-0026",
    description: `description $26`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$26`,
    discount: `discount-$26`,
    total: `total-$26`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0027",
    invoiceId: "INVOICEID-0027",
    description: `description $27`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$27`,
    discount: `discount-$27`,
    total: `total-$27`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0028",
    invoiceId: "INVOICEID-0028",
    description: `description $28`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$28`,
    discount: `discount-$28`,
    total: `total-$28`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0029",
    invoiceId: "INVOICEID-0029",
    description: `description $29`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$29`,
    discount: `discount-$29`,
    total: `total-$29`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0030",
    invoiceId: "INVOICEID-0030",
    description: `description $30`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$30`,
    discount: `discount-$30`,
    total: `total-$30`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0031",
    invoiceId: "INVOICEID-0031",
    description: `description $31`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$31`,
    discount: `discount-$31`,
    total: `total-$31`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0032",
    invoiceId: "INVOICEID-0032",
    description: `description $32`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$32`,
    discount: `discount-$32`,
    total: `total-$32`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0033",
    invoiceId: "INVOICEID-0033",
    description: `description $33`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$33`,
    discount: `discount-$33`,
    total: `total-$33`,
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0034",
    invoiceId: "INVOICEID-0034",
    description: `description $34`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$34`,
    discount: `discount-$34`,
    total: `total-$34`,
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0035",
    invoiceId: "INVOICEID-0035",
    description: `description $35`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$35`,
    discount: `discount-$35`,
    total: `total-$35`,
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0036",
    invoiceId: "INVOICEID-0036",
    description: `description $36`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$36`,
    discount: `discount-$36`,
    total: `total-$36`,
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0037",
    invoiceId: "INVOICEID-0037",
    description: `description $37`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$37`,
    discount: `discount-$37`,
    total: `total-$37`,
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0038",
    invoiceId: "INVOICEID-0038",
    description: `description $38`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$38`,
    discount: `discount-$38`,
    total: `total-$38`,
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0039",
    invoiceId: "INVOICEID-0039",
    description: `description $39`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$39`,
    discount: `discount-$39`,
    total: `total-$39`,
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0040",
    invoiceId: "INVOICEID-0040",
    description: `description $40`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$40`,
    discount: `discount-$40`,
    total: `total-$40`,
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0041",
    invoiceId: "INVOICEID-0041",
    description: `description $41`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$41`,
    discount: `discount-$41`,
    total: `total-$41`,
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0042",
    invoiceId: "INVOICEID-0042",
    description: `description $42`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$42`,
    discount: `discount-$42`,
    total: `total-$42`,
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0043",
    invoiceId: "INVOICEID-0043",
    description: `description $43`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$43`,
    discount: `discount-$43`,
    total: `total-$43`,
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0044",
    invoiceId: "INVOICEID-0044",
    description: `description $44`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$44`,
    discount: `discount-$44`,
    total: `total-$44`,
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0045",
    invoiceId: "INVOICEID-0045",
    description: `description $45`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$45`,
    discount: `discount-$45`,
    total: `total-$45`,
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0046",
    invoiceId: "INVOICEID-0046",
    description: `description $46`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$46`,
    discount: `discount-$46`,
    total: `total-$46`,
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0047",
    invoiceId: "INVOICEID-0047",
    description: `description $47`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$47`,
    discount: `discount-$47`,
    total: `total-$47`,
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0048",
    invoiceId: "INVOICEID-0048",
    description: `description $48`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$48`,
    discount: `discount-$48`,
    total: `total-$48`,
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0049",
    invoiceId: "INVOICEID-0049",
    description: `description $49`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$49`,
    discount: `discount-$49`,
    total: `total-$49`,
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0050",
    invoiceId: "INVOICEID-0050",
    description: `description $50`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$50`,
    discount: `discount-$50`,
    total: `total-$50`,
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0051",
    invoiceId: "INVOICEID-0051",
    description: `description $51`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$51`,
    discount: `discount-$51`,
    total: `total-$51`,
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0052",
    invoiceId: "INVOICEID-0052",
    description: `description $52`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$52`,
    discount: `discount-$52`,
    total: `total-$52`,
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0053",
    invoiceId: "INVOICEID-0053",
    description: `description $53`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$53`,
    discount: `discount-$53`,
    total: `total-$53`,
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0054",
    invoiceId: "INVOICEID-0054",
    description: `description $54`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$54`,
    discount: `discount-$54`,
    total: `total-$54`,
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0055",
    invoiceId: "INVOICEID-0055",
    description: `description $55`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$55`,
    discount: `discount-$55`,
    total: `total-$55`,
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0056",
    invoiceId: "INVOICEID-0056",
    description: `description $56`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$56`,
    discount: `discount-$56`,
    total: `total-$56`,
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0057",
    invoiceId: "INVOICEID-0057",
    description: `description $57`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$57`,
    discount: `discount-$57`,
    total: `total-$57`,
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0058",
    invoiceId: "INVOICEID-0058",
    description: `description $58`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$58`,
    discount: `discount-$58`,
    total: `total-$58`,
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0059",
    invoiceId: "INVOICEID-0059",
    description: `description $59`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$59`,
    discount: `discount-$59`,
    total: `total-$59`,
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    itemId: "ITEMID-0060",
    invoiceId: "INVOICEID-0060",
    description: `description $60`,
    quantity: (i % 20) + 1,
    unitPrice: `unitPrice-$60`,
    discount: `discount-$60`,
    total: `total-$60`,
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findBillingItemsById(records, id) {
  return records.find(record => record.itemId === id) ?? null;
}
export function filterBillingItems(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchBillingItems(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortBillingItems(records, field = "itemId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateBillingItems(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeBillingItems(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateBillingItems(records, id, patch = {}) {
  return records.map(record => record.itemId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeBillingItems(records, id) {
  return records.filter(record => record.itemId !== id);
}
export function upsertBillingItems(records, record) {
  const existing = findBillingItemsById(records, record.itemId);
  return existing ? updateBillingItems(records, record.itemId, record) : [...records, normalizeBillingItems(record)];
}
export function groupBillingItemsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countBillingItemsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupBillingItemsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapBillingItemsToOptions(records, labelField = "invoiceId") {
  return records.map(record => ({ value: record.itemId, label: String(record[labelField] ?? record.itemId) }));
}
export function mergeBillingItemsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.itemId === record.itemId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditBillingItemsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateBillingItemsCompleteness(record = {}) {
  const required = ["itemId", "invoiceId", "description", "quantity", "unitPrice"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1BillingItems(record = {}) {
  const score = [record.invoiceId, record.description].filter(Boolean).length;
  return { rule: "billing_items-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2BillingItems(record = {}) {
  const score = [record.description, record.quantity].filter(Boolean).length;
  return { rule: "billing_items-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3BillingItems(record = {}) {
  const score = [record.quantity, record.unitPrice].filter(Boolean).length;
  return { rule: "billing_items-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4BillingItems(record = {}) {
  const score = [record.unitPrice, record.discount].filter(Boolean).length;
  return { rule: "billing_items-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5BillingItems(record = {}) {
  const score = [record.discount, record.total].filter(Boolean).length;
  return { rule: "billing_items-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6BillingItems(record = {}) {
  const score = [record.total, record.itemId].filter(Boolean).length;
  return { rule: "billing_items-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7BillingItems(record = {}) {
  const score = [record.itemId, record.invoiceId].filter(Boolean).length;
  return { rule: "billing_items-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8BillingItems(record = {}) {
  const score = [record.invoiceId, record.description].filter(Boolean).length;
  return { rule: "billing_items-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9BillingItems(record = {}) {
  const score = [record.description, record.quantity].filter(Boolean).length;
  return { rule: "billing_items-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10BillingItems(record = {}) {
  const score = [record.quantity, record.unitPrice].filter(Boolean).length;
  return { rule: "billing_items-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11BillingItems(record = {}) {
  const score = [record.unitPrice, record.discount].filter(Boolean).length;
  return { rule: "billing_items-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12BillingItems(record = {}) {
  const score = [record.discount, record.total].filter(Boolean).length;
  return { rule: "billing_items-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
