/** Medications domain service for VitaCare healthcare operations. */
export const MedicationsFields = ["medicationId", "name", "genericName", "form", "strength", "route", "status"];
export const MedicationsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createMedications(input = {}) {
  const now = new Date().toISOString();
  return {
    medicationId: input.medicationId ?? null,
    name: input.name ?? null,
    genericName: input.genericName ?? null,
    form: input.form ?? null,
    strength: input.strength ?? null,
    route: input.route ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeMedications(record = {}) {
  const normalized = createMedications(record);
  if (typeof normalized.medicationId === "string") normalized.medicationId = normalized.medicationId.trim();
  if (typeof normalized.name === "string") normalized.name = normalized.name.trim();
  if (typeof normalized.genericName === "string") normalized.genericName = normalized.genericName.trim();
  if (typeof normalized.form === "string") normalized.form = normalized.form.trim();
  if (typeof normalized.strength === "string") normalized.strength = normalized.strength.trim();
  if (typeof normalized.route === "string") normalized.route = normalized.route.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateMedications(record = {}) {
  const errors = {};
  if (record.medicationId === null || record.medicationId === undefined || record.medicationId === "") errors.medicationId = "medicationId is required";
  if (record.name === null || record.name === undefined || record.name === "") errors.name = "name is required";
  if (record.genericName === null || record.genericName === undefined || record.genericName === "") errors.genericName = "genericName is required";
  if (record.form === null || record.form === undefined || record.form === "") errors.form = "form is required";
  if (record.strength === null || record.strength === undefined || record.strength === "") errors.strength = "strength is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleMedicationsRecords = [
  {
    medicationId: "MEDICATIONID-0001",
    name: `name $1`,
    genericName: `genericName-$1`,
    form: `form-$1`,
    strength: `strength-$1`,
    route: `route-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0002",
    name: `name $2`,
    genericName: `genericName-$2`,
    form: `form-$2`,
    strength: `strength-$2`,
    route: `route-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0003",
    name: `name $3`,
    genericName: `genericName-$3`,
    form: `form-$3`,
    strength: `strength-$3`,
    route: `route-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0004",
    name: `name $4`,
    genericName: `genericName-$4`,
    form: `form-$4`,
    strength: `strength-$4`,
    route: `route-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0005",
    name: `name $5`,
    genericName: `genericName-$5`,
    form: `form-$5`,
    strength: `strength-$5`,
    route: `route-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0006",
    name: `name $6`,
    genericName: `genericName-$6`,
    form: `form-$6`,
    strength: `strength-$6`,
    route: `route-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0007",
    name: `name $7`,
    genericName: `genericName-$7`,
    form: `form-$7`,
    strength: `strength-$7`,
    route: `route-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0008",
    name: `name $8`,
    genericName: `genericName-$8`,
    form: `form-$8`,
    strength: `strength-$8`,
    route: `route-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0009",
    name: `name $9`,
    genericName: `genericName-$9`,
    form: `form-$9`,
    strength: `strength-$9`,
    route: `route-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0010",
    name: `name $10`,
    genericName: `genericName-$10`,
    form: `form-$10`,
    strength: `strength-$10`,
    route: `route-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0011",
    name: `name $11`,
    genericName: `genericName-$11`,
    form: `form-$11`,
    strength: `strength-$11`,
    route: `route-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0012",
    name: `name $12`,
    genericName: `genericName-$12`,
    form: `form-$12`,
    strength: `strength-$12`,
    route: `route-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0013",
    name: `name $13`,
    genericName: `genericName-$13`,
    form: `form-$13`,
    strength: `strength-$13`,
    route: `route-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0014",
    name: `name $14`,
    genericName: `genericName-$14`,
    form: `form-$14`,
    strength: `strength-$14`,
    route: `route-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0015",
    name: `name $15`,
    genericName: `genericName-$15`,
    form: `form-$15`,
    strength: `strength-$15`,
    route: `route-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0016",
    name: `name $16`,
    genericName: `genericName-$16`,
    form: `form-$16`,
    strength: `strength-$16`,
    route: `route-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0017",
    name: `name $17`,
    genericName: `genericName-$17`,
    form: `form-$17`,
    strength: `strength-$17`,
    route: `route-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0018",
    name: `name $18`,
    genericName: `genericName-$18`,
    form: `form-$18`,
    strength: `strength-$18`,
    route: `route-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0019",
    name: `name $19`,
    genericName: `genericName-$19`,
    form: `form-$19`,
    strength: `strength-$19`,
    route: `route-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0020",
    name: `name $20`,
    genericName: `genericName-$20`,
    form: `form-$20`,
    strength: `strength-$20`,
    route: `route-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0021",
    name: `name $21`,
    genericName: `genericName-$21`,
    form: `form-$21`,
    strength: `strength-$21`,
    route: `route-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0022",
    name: `name $22`,
    genericName: `genericName-$22`,
    form: `form-$22`,
    strength: `strength-$22`,
    route: `route-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0023",
    name: `name $23`,
    genericName: `genericName-$23`,
    form: `form-$23`,
    strength: `strength-$23`,
    route: `route-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0024",
    name: `name $24`,
    genericName: `genericName-$24`,
    form: `form-$24`,
    strength: `strength-$24`,
    route: `route-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0025",
    name: `name $25`,
    genericName: `genericName-$25`,
    form: `form-$25`,
    strength: `strength-$25`,
    route: `route-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0026",
    name: `name $26`,
    genericName: `genericName-$26`,
    form: `form-$26`,
    strength: `strength-$26`,
    route: `route-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0027",
    name: `name $27`,
    genericName: `genericName-$27`,
    form: `form-$27`,
    strength: `strength-$27`,
    route: `route-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0028",
    name: `name $28`,
    genericName: `genericName-$28`,
    form: `form-$28`,
    strength: `strength-$28`,
    route: `route-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0029",
    name: `name $29`,
    genericName: `genericName-$29`,
    form: `form-$29`,
    strength: `strength-$29`,
    route: `route-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0030",
    name: `name $30`,
    genericName: `genericName-$30`,
    form: `form-$30`,
    strength: `strength-$30`,
    route: `route-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0031",
    name: `name $31`,
    genericName: `genericName-$31`,
    form: `form-$31`,
    strength: `strength-$31`,
    route: `route-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0032",
    name: `name $32`,
    genericName: `genericName-$32`,
    form: `form-$32`,
    strength: `strength-$32`,
    route: `route-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0033",
    name: `name $33`,
    genericName: `genericName-$33`,
    form: `form-$33`,
    strength: `strength-$33`,
    route: `route-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0034",
    name: `name $34`,
    genericName: `genericName-$34`,
    form: `form-$34`,
    strength: `strength-$34`,
    route: `route-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0035",
    name: `name $35`,
    genericName: `genericName-$35`,
    form: `form-$35`,
    strength: `strength-$35`,
    route: `route-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0036",
    name: `name $36`,
    genericName: `genericName-$36`,
    form: `form-$36`,
    strength: `strength-$36`,
    route: `route-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0037",
    name: `name $37`,
    genericName: `genericName-$37`,
    form: `form-$37`,
    strength: `strength-$37`,
    route: `route-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0038",
    name: `name $38`,
    genericName: `genericName-$38`,
    form: `form-$38`,
    strength: `strength-$38`,
    route: `route-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0039",
    name: `name $39`,
    genericName: `genericName-$39`,
    form: `form-$39`,
    strength: `strength-$39`,
    route: `route-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0040",
    name: `name $40`,
    genericName: `genericName-$40`,
    form: `form-$40`,
    strength: `strength-$40`,
    route: `route-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0041",
    name: `name $41`,
    genericName: `genericName-$41`,
    form: `form-$41`,
    strength: `strength-$41`,
    route: `route-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0042",
    name: `name $42`,
    genericName: `genericName-$42`,
    form: `form-$42`,
    strength: `strength-$42`,
    route: `route-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0043",
    name: `name $43`,
    genericName: `genericName-$43`,
    form: `form-$43`,
    strength: `strength-$43`,
    route: `route-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0044",
    name: `name $44`,
    genericName: `genericName-$44`,
    form: `form-$44`,
    strength: `strength-$44`,
    route: `route-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0045",
    name: `name $45`,
    genericName: `genericName-$45`,
    form: `form-$45`,
    strength: `strength-$45`,
    route: `route-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0046",
    name: `name $46`,
    genericName: `genericName-$46`,
    form: `form-$46`,
    strength: `strength-$46`,
    route: `route-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0047",
    name: `name $47`,
    genericName: `genericName-$47`,
    form: `form-$47`,
    strength: `strength-$47`,
    route: `route-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0048",
    name: `name $48`,
    genericName: `genericName-$48`,
    form: `form-$48`,
    strength: `strength-$48`,
    route: `route-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0049",
    name: `name $49`,
    genericName: `genericName-$49`,
    form: `form-$49`,
    strength: `strength-$49`,
    route: `route-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0050",
    name: `name $50`,
    genericName: `genericName-$50`,
    form: `form-$50`,
    strength: `strength-$50`,
    route: `route-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0051",
    name: `name $51`,
    genericName: `genericName-$51`,
    form: `form-$51`,
    strength: `strength-$51`,
    route: `route-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0052",
    name: `name $52`,
    genericName: `genericName-$52`,
    form: `form-$52`,
    strength: `strength-$52`,
    route: `route-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0053",
    name: `name $53`,
    genericName: `genericName-$53`,
    form: `form-$53`,
    strength: `strength-$53`,
    route: `route-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0054",
    name: `name $54`,
    genericName: `genericName-$54`,
    form: `form-$54`,
    strength: `strength-$54`,
    route: `route-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0055",
    name: `name $55`,
    genericName: `genericName-$55`,
    form: `form-$55`,
    strength: `strength-$55`,
    route: `route-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0056",
    name: `name $56`,
    genericName: `genericName-$56`,
    form: `form-$56`,
    strength: `strength-$56`,
    route: `route-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0057",
    name: `name $57`,
    genericName: `genericName-$57`,
    form: `form-$57`,
    strength: `strength-$57`,
    route: `route-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0058",
    name: `name $58`,
    genericName: `genericName-$58`,
    form: `form-$58`,
    strength: `strength-$58`,
    route: `route-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0059",
    name: `name $59`,
    genericName: `genericName-$59`,
    form: `form-$59`,
    strength: `strength-$59`,
    route: `route-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    medicationId: "MEDICATIONID-0060",
    name: `name $60`,
    genericName: `genericName-$60`,
    form: `form-$60`,
    strength: `strength-$60`,
    route: `route-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findMedicationsById(records, id) {
  return records.find(record => record.medicationId === id) ?? null;
}
export function filterMedications(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchMedications(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortMedications(records, field = "medicationId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateMedications(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeMedications(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateMedications(records, id, patch = {}) {
  return records.map(record => record.medicationId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeMedications(records, id) {
  return records.filter(record => record.medicationId !== id);
}
export function upsertMedications(records, record) {
  const existing = findMedicationsById(records, record.medicationId);
  return existing ? updateMedications(records, record.medicationId, record) : [...records, normalizeMedications(record)];
}
export function groupMedicationsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countMedicationsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupMedicationsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapMedicationsToOptions(records, labelField = "name") {
  return records.map(record => ({ value: record.medicationId, label: String(record[labelField] ?? record.medicationId) }));
}
export function mergeMedicationsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.medicationId === record.medicationId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditMedicationsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateMedicationsCompleteness(record = {}) {
  const required = ["medicationId", "name", "genericName", "form", "strength"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1Medications(record = {}) {
  const score = [record.name, record.genericName].filter(Boolean).length;
  return { rule: "medications-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2Medications(record = {}) {
  const score = [record.genericName, record.form].filter(Boolean).length;
  return { rule: "medications-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3Medications(record = {}) {
  const score = [record.form, record.strength].filter(Boolean).length;
  return { rule: "medications-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4Medications(record = {}) {
  const score = [record.strength, record.route].filter(Boolean).length;
  return { rule: "medications-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5Medications(record = {}) {
  const score = [record.route, record.status].filter(Boolean).length;
  return { rule: "medications-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6Medications(record = {}) {
  const score = [record.status, record.medicationId].filter(Boolean).length;
  return { rule: "medications-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7Medications(record = {}) {
  const score = [record.medicationId, record.name].filter(Boolean).length;
  return { rule: "medications-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8Medications(record = {}) {
  const score = [record.name, record.genericName].filter(Boolean).length;
  return { rule: "medications-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9Medications(record = {}) {
  const score = [record.genericName, record.form].filter(Boolean).length;
  return { rule: "medications-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10Medications(record = {}) {
  const score = [record.form, record.strength].filter(Boolean).length;
  return { rule: "medications-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11Medications(record = {}) {
  const score = [record.strength, record.route].filter(Boolean).length;
  return { rule: "medications-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12Medications(record = {}) {
  const score = [record.route, record.status].filter(Boolean).length;
  return { rule: "medications-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
