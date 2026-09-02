/** InsuranceClaims domain service for VitaCare healthcare operations. */
export const InsuranceClaimsFields = ["claimId", "patientId", "invoiceId", "payer", "policyNumber", "submittedAt", "status"];
export const InsuranceClaimsStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createInsuranceClaims(input = {}) {
  const now = new Date().toISOString();
  return {
    claimId: input.claimId ?? null,
    patientId: input.patientId ?? null,
    invoiceId: input.invoiceId ?? null,
    payer: input.payer ?? null,
    policyNumber: input.policyNumber ?? null,
    submittedAt: input.submittedAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeInsuranceClaims(record = {}) {
  const normalized = createInsuranceClaims(record);
  if (typeof normalized.claimId === "string") normalized.claimId = normalized.claimId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.invoiceId === "string") normalized.invoiceId = normalized.invoiceId.trim();
  if (typeof normalized.payer === "string") normalized.payer = normalized.payer.trim();
  if (typeof normalized.policyNumber === "string") normalized.policyNumber = normalized.policyNumber.trim();
  if (typeof normalized.submittedAt === "string") normalized.submittedAt = normalized.submittedAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateInsuranceClaims(record = {}) {
  const errors = {};
  if (record.claimId === null || record.claimId === undefined || record.claimId === "") errors.claimId = "claimId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.invoiceId === null || record.invoiceId === undefined || record.invoiceId === "") errors.invoiceId = "invoiceId is required";
  if (record.payer === null || record.payer === undefined || record.payer === "") errors.payer = "payer is required";
  if (record.policyNumber === null || record.policyNumber === undefined || record.policyNumber === "") errors.policyNumber = "policyNumber is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleInsuranceClaimsRecords = [
  {
    claimId: "CLAIMID-0001",
    patientId: "PATIENTID-0001",
    invoiceId: "INVOICEID-0001",
    payer: `payer-$1`,
    policyNumber: `policyNumber-$1`,
    submittedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0002",
    patientId: "PATIENTID-0002",
    invoiceId: "INVOICEID-0002",
    payer: `payer-$2`,
    policyNumber: `policyNumber-$2`,
    submittedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0003",
    patientId: "PATIENTID-0003",
    invoiceId: "INVOICEID-0003",
    payer: `payer-$3`,
    policyNumber: `policyNumber-$3`,
    submittedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0004",
    patientId: "PATIENTID-0004",
    invoiceId: "INVOICEID-0004",
    payer: `payer-$4`,
    policyNumber: `policyNumber-$4`,
    submittedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0005",
    patientId: "PATIENTID-0005",
    invoiceId: "INVOICEID-0005",
    payer: `payer-$5`,
    policyNumber: `policyNumber-$5`,
    submittedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0006",
    patientId: "PATIENTID-0006",
    invoiceId: "INVOICEID-0006",
    payer: `payer-$6`,
    policyNumber: `policyNumber-$6`,
    submittedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0007",
    patientId: "PATIENTID-0007",
    invoiceId: "INVOICEID-0007",
    payer: `payer-$7`,
    policyNumber: `policyNumber-$7`,
    submittedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0008",
    patientId: "PATIENTID-0008",
    invoiceId: "INVOICEID-0008",
    payer: `payer-$8`,
    policyNumber: `policyNumber-$8`,
    submittedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0009",
    patientId: "PATIENTID-0009",
    invoiceId: "INVOICEID-0009",
    payer: `payer-$9`,
    policyNumber: `policyNumber-$9`,
    submittedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0010",
    patientId: "PATIENTID-0010",
    invoiceId: "INVOICEID-0010",
    payer: `payer-$10`,
    policyNumber: `policyNumber-$10`,
    submittedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0011",
    patientId: "PATIENTID-0011",
    invoiceId: "INVOICEID-0011",
    payer: `payer-$11`,
    policyNumber: `policyNumber-$11`,
    submittedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0012",
    patientId: "PATIENTID-0012",
    invoiceId: "INVOICEID-0012",
    payer: `payer-$12`,
    policyNumber: `policyNumber-$12`,
    submittedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0013",
    patientId: "PATIENTID-0013",
    invoiceId: "INVOICEID-0013",
    payer: `payer-$13`,
    policyNumber: `policyNumber-$13`,
    submittedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0014",
    patientId: "PATIENTID-0014",
    invoiceId: "INVOICEID-0014",
    payer: `payer-$14`,
    policyNumber: `policyNumber-$14`,
    submittedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0015",
    patientId: "PATIENTID-0015",
    invoiceId: "INVOICEID-0015",
    payer: `payer-$15`,
    policyNumber: `policyNumber-$15`,
    submittedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0016",
    patientId: "PATIENTID-0016",
    invoiceId: "INVOICEID-0016",
    payer: `payer-$16`,
    policyNumber: `policyNumber-$16`,
    submittedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0017",
    patientId: "PATIENTID-0017",
    invoiceId: "INVOICEID-0017",
    payer: `payer-$17`,
    policyNumber: `policyNumber-$17`,
    submittedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0018",
    patientId: "PATIENTID-0018",
    invoiceId: "INVOICEID-0018",
    payer: `payer-$18`,
    policyNumber: `policyNumber-$18`,
    submittedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0019",
    patientId: "PATIENTID-0019",
    invoiceId: "INVOICEID-0019",
    payer: `payer-$19`,
    policyNumber: `policyNumber-$19`,
    submittedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0020",
    patientId: "PATIENTID-0020",
    invoiceId: "INVOICEID-0020",
    payer: `payer-$20`,
    policyNumber: `policyNumber-$20`,
    submittedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0021",
    patientId: "PATIENTID-0021",
    invoiceId: "INVOICEID-0021",
    payer: `payer-$21`,
    policyNumber: `policyNumber-$21`,
    submittedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0022",
    patientId: "PATIENTID-0022",
    invoiceId: "INVOICEID-0022",
    payer: `payer-$22`,
    policyNumber: `policyNumber-$22`,
    submittedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0023",
    patientId: "PATIENTID-0023",
    invoiceId: "INVOICEID-0023",
    payer: `payer-$23`,
    policyNumber: `policyNumber-$23`,
    submittedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0024",
    patientId: "PATIENTID-0024",
    invoiceId: "INVOICEID-0024",
    payer: `payer-$24`,
    policyNumber: `policyNumber-$24`,
    submittedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0025",
    patientId: "PATIENTID-0025",
    invoiceId: "INVOICEID-0025",
    payer: `payer-$25`,
    policyNumber: `policyNumber-$25`,
    submittedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0026",
    patientId: "PATIENTID-0026",
    invoiceId: "INVOICEID-0026",
    payer: `payer-$26`,
    policyNumber: `policyNumber-$26`,
    submittedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0027",
    patientId: "PATIENTID-0027",
    invoiceId: "INVOICEID-0027",
    payer: `payer-$27`,
    policyNumber: `policyNumber-$27`,
    submittedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0028",
    patientId: "PATIENTID-0028",
    invoiceId: "INVOICEID-0028",
    payer: `payer-$28`,
    policyNumber: `policyNumber-$28`,
    submittedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0029",
    patientId: "PATIENTID-0029",
    invoiceId: "INVOICEID-0029",
    payer: `payer-$29`,
    policyNumber: `policyNumber-$29`,
    submittedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0030",
    patientId: "PATIENTID-0030",
    invoiceId: "INVOICEID-0030",
    payer: `payer-$30`,
    policyNumber: `policyNumber-$30`,
    submittedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0031",
    patientId: "PATIENTID-0031",
    invoiceId: "INVOICEID-0031",
    payer: `payer-$31`,
    policyNumber: `policyNumber-$31`,
    submittedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0032",
    patientId: "PATIENTID-0032",
    invoiceId: "INVOICEID-0032",
    payer: `payer-$32`,
    policyNumber: `policyNumber-$32`,
    submittedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0033",
    patientId: "PATIENTID-0033",
    invoiceId: "INVOICEID-0033",
    payer: `payer-$33`,
    policyNumber: `policyNumber-$33`,
    submittedAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0034",
    patientId: "PATIENTID-0034",
    invoiceId: "INVOICEID-0034",
    payer: `payer-$34`,
    policyNumber: `policyNumber-$34`,
    submittedAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0035",
    patientId: "PATIENTID-0035",
    invoiceId: "INVOICEID-0035",
    payer: `payer-$35`,
    policyNumber: `policyNumber-$35`,
    submittedAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0036",
    patientId: "PATIENTID-0036",
    invoiceId: "INVOICEID-0036",
    payer: `payer-$36`,
    policyNumber: `policyNumber-$36`,
    submittedAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0037",
    patientId: "PATIENTID-0037",
    invoiceId: "INVOICEID-0037",
    payer: `payer-$37`,
    policyNumber: `policyNumber-$37`,
    submittedAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0038",
    patientId: "PATIENTID-0038",
    invoiceId: "INVOICEID-0038",
    payer: `payer-$38`,
    policyNumber: `policyNumber-$38`,
    submittedAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0039",
    patientId: "PATIENTID-0039",
    invoiceId: "INVOICEID-0039",
    payer: `payer-$39`,
    policyNumber: `policyNumber-$39`,
    submittedAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0040",
    patientId: "PATIENTID-0040",
    invoiceId: "INVOICEID-0040",
    payer: `payer-$40`,
    policyNumber: `policyNumber-$40`,
    submittedAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0041",
    patientId: "PATIENTID-0041",
    invoiceId: "INVOICEID-0041",
    payer: `payer-$41`,
    policyNumber: `policyNumber-$41`,
    submittedAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0042",
    patientId: "PATIENTID-0042",
    invoiceId: "INVOICEID-0042",
    payer: `payer-$42`,
    policyNumber: `policyNumber-$42`,
    submittedAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0043",
    patientId: "PATIENTID-0043",
    invoiceId: "INVOICEID-0043",
    payer: `payer-$43`,
    policyNumber: `policyNumber-$43`,
    submittedAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0044",
    patientId: "PATIENTID-0044",
    invoiceId: "INVOICEID-0044",
    payer: `payer-$44`,
    policyNumber: `policyNumber-$44`,
    submittedAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0045",
    patientId: "PATIENTID-0045",
    invoiceId: "INVOICEID-0045",
    payer: `payer-$45`,
    policyNumber: `policyNumber-$45`,
    submittedAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0046",
    patientId: "PATIENTID-0046",
    invoiceId: "INVOICEID-0046",
    payer: `payer-$46`,
    policyNumber: `policyNumber-$46`,
    submittedAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0047",
    patientId: "PATIENTID-0047",
    invoiceId: "INVOICEID-0047",
    payer: `payer-$47`,
    policyNumber: `policyNumber-$47`,
    submittedAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0048",
    patientId: "PATIENTID-0048",
    invoiceId: "INVOICEID-0048",
    payer: `payer-$48`,
    policyNumber: `policyNumber-$48`,
    submittedAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0049",
    patientId: "PATIENTID-0049",
    invoiceId: "INVOICEID-0049",
    payer: `payer-$49`,
    policyNumber: `policyNumber-$49`,
    submittedAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0050",
    patientId: "PATIENTID-0050",
    invoiceId: "INVOICEID-0050",
    payer: `payer-$50`,
    policyNumber: `policyNumber-$50`,
    submittedAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0051",
    patientId: "PATIENTID-0051",
    invoiceId: "INVOICEID-0051",
    payer: `payer-$51`,
    policyNumber: `policyNumber-$51`,
    submittedAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0052",
    patientId: "PATIENTID-0052",
    invoiceId: "INVOICEID-0052",
    payer: `payer-$52`,
    policyNumber: `policyNumber-$52`,
    submittedAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0053",
    patientId: "PATIENTID-0053",
    invoiceId: "INVOICEID-0053",
    payer: `payer-$53`,
    policyNumber: `policyNumber-$53`,
    submittedAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0054",
    patientId: "PATIENTID-0054",
    invoiceId: "INVOICEID-0054",
    payer: `payer-$54`,
    policyNumber: `policyNumber-$54`,
    submittedAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0055",
    patientId: "PATIENTID-0055",
    invoiceId: "INVOICEID-0055",
    payer: `payer-$55`,
    policyNumber: `policyNumber-$55`,
    submittedAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0056",
    patientId: "PATIENTID-0056",
    invoiceId: "INVOICEID-0056",
    payer: `payer-$56`,
    policyNumber: `policyNumber-$56`,
    submittedAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0057",
    patientId: "PATIENTID-0057",
    invoiceId: "INVOICEID-0057",
    payer: `payer-$57`,
    policyNumber: `policyNumber-$57`,
    submittedAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0058",
    patientId: "PATIENTID-0058",
    invoiceId: "INVOICEID-0058",
    payer: `payer-$58`,
    policyNumber: `policyNumber-$58`,
    submittedAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0059",
    patientId: "PATIENTID-0059",
    invoiceId: "INVOICEID-0059",
    payer: `payer-$59`,
    policyNumber: `policyNumber-$59`,
    submittedAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    claimId: "CLAIMID-0060",
    patientId: "PATIENTID-0060",
    invoiceId: "INVOICEID-0060",
    payer: `payer-$60`,
    policyNumber: `policyNumber-$60`,
    submittedAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findInsuranceClaimsById(records, id) {
  return records.find(record => record.claimId === id) ?? null;
}
export function filterInsuranceClaims(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchInsuranceClaims(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortInsuranceClaims(records, field = "claimId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateInsuranceClaims(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeInsuranceClaims(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateInsuranceClaims(records, id, patch = {}) {
  return records.map(record => record.claimId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeInsuranceClaims(records, id) {
  return records.filter(record => record.claimId !== id);
}
export function upsertInsuranceClaims(records, record) {
  const existing = findInsuranceClaimsById(records, record.claimId);
  return existing ? updateInsuranceClaims(records, record.claimId, record) : [...records, normalizeInsuranceClaims(record)];
}
export function groupInsuranceClaimsBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countInsuranceClaimsBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupInsuranceClaimsBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapInsuranceClaimsToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.claimId, label: String(record[labelField] ?? record.claimId) }));
}
export function mergeInsuranceClaimsLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.claimId === record.claimId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditInsuranceClaimsChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateInsuranceClaimsCompleteness(record = {}) {
  const required = ["claimId", "patientId", "invoiceId", "payer", "policyNumber"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1InsuranceClaims(record = {}) {
  const score = [record.patientId, record.invoiceId].filter(Boolean).length;
  return { rule: "insurance_claims-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2InsuranceClaims(record = {}) {
  const score = [record.invoiceId, record.payer].filter(Boolean).length;
  return { rule: "insurance_claims-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3InsuranceClaims(record = {}) {
  const score = [record.payer, record.policyNumber].filter(Boolean).length;
  return { rule: "insurance_claims-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4InsuranceClaims(record = {}) {
  const score = [record.policyNumber, record.submittedAt].filter(Boolean).length;
  return { rule: "insurance_claims-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5InsuranceClaims(record = {}) {
  const score = [record.submittedAt, record.status].filter(Boolean).length;
  return { rule: "insurance_claims-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6InsuranceClaims(record = {}) {
  const score = [record.status, record.claimId].filter(Boolean).length;
  return { rule: "insurance_claims-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7InsuranceClaims(record = {}) {
  const score = [record.claimId, record.patientId].filter(Boolean).length;
  return { rule: "insurance_claims-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8InsuranceClaims(record = {}) {
  const score = [record.patientId, record.invoiceId].filter(Boolean).length;
  return { rule: "insurance_claims-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9InsuranceClaims(record = {}) {
  const score = [record.invoiceId, record.payer].filter(Boolean).length;
  return { rule: "insurance_claims-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10InsuranceClaims(record = {}) {
  const score = [record.payer, record.policyNumber].filter(Boolean).length;
  return { rule: "insurance_claims-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11InsuranceClaims(record = {}) {
  const score = [record.policyNumber, record.submittedAt].filter(Boolean).length;
  return { rule: "insurance_claims-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12InsuranceClaims(record = {}) {
  const score = [record.submittedAt, record.status].filter(Boolean).length;
  return { rule: "insurance_claims-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
