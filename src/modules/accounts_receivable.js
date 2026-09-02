/** AccountsReceivable domain service for VitaCare healthcare operations. */
export const AccountsReceivableFields = ["accountId", "patientId", "invoiceId", "balance", "dueDate", "agingBucket", "status"];
export const AccountsReceivableStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createAccountsReceivable(input = {}) {
  const now = new Date().toISOString();
  return {
    accountId: input.accountId ?? null,
    patientId: input.patientId ?? null,
    invoiceId: input.invoiceId ?? null,
    balance: input.balance ?? null,
    dueDate: input.dueDate ?? null,
    agingBucket: input.agingBucket ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeAccountsReceivable(record = {}) {
  const normalized = createAccountsReceivable(record);
  if (typeof normalized.accountId === "string") normalized.accountId = normalized.accountId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.invoiceId === "string") normalized.invoiceId = normalized.invoiceId.trim();
  if (typeof normalized.balance === "string") normalized.balance = normalized.balance.trim();
  if (typeof normalized.dueDate === "string") normalized.dueDate = normalized.dueDate.trim();
  if (typeof normalized.agingBucket === "string") normalized.agingBucket = normalized.agingBucket.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateAccountsReceivable(record = {}) {
  const errors = {};
  if (record.accountId === null || record.accountId === undefined || record.accountId === "") errors.accountId = "accountId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.invoiceId === null || record.invoiceId === undefined || record.invoiceId === "") errors.invoiceId = "invoiceId is required";
  if (record.balance === null || record.balance === undefined || record.balance === "") errors.balance = "balance is required";
  if (record.dueDate === null || record.dueDate === undefined || record.dueDate === "") errors.dueDate = "dueDate is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleAccountsReceivableRecords = [
  {
    accountId: "ACCOUNTID-0001",
    patientId: "PATIENTID-0001",
    invoiceId: "INVOICEID-0001",
    balance: `balance-$1`,
    dueDate: "2026-09-02",
    agingBucket: `agingBucket-$1`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0002",
    patientId: "PATIENTID-0002",
    invoiceId: "INVOICEID-0002",
    balance: `balance-$2`,
    dueDate: "2026-09-03",
    agingBucket: `agingBucket-$2`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0003",
    patientId: "PATIENTID-0003",
    invoiceId: "INVOICEID-0003",
    balance: `balance-$3`,
    dueDate: "2026-09-04",
    agingBucket: `agingBucket-$3`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0004",
    patientId: "PATIENTID-0004",
    invoiceId: "INVOICEID-0004",
    balance: `balance-$4`,
    dueDate: "2026-09-05",
    agingBucket: `agingBucket-$4`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0005",
    patientId: "PATIENTID-0005",
    invoiceId: "INVOICEID-0005",
    balance: `balance-$5`,
    dueDate: "2026-09-06",
    agingBucket: `agingBucket-$5`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0006",
    patientId: "PATIENTID-0006",
    invoiceId: "INVOICEID-0006",
    balance: `balance-$6`,
    dueDate: "2026-09-07",
    agingBucket: `agingBucket-$6`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0007",
    patientId: "PATIENTID-0007",
    invoiceId: "INVOICEID-0007",
    balance: `balance-$7`,
    dueDate: "2026-09-08",
    agingBucket: `agingBucket-$7`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0008",
    patientId: "PATIENTID-0008",
    invoiceId: "INVOICEID-0008",
    balance: `balance-$8`,
    dueDate: "2026-09-09",
    agingBucket: `agingBucket-$8`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0009",
    patientId: "PATIENTID-0009",
    invoiceId: "INVOICEID-0009",
    balance: `balance-$9`,
    dueDate: "2026-09-10",
    agingBucket: `agingBucket-$9`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0010",
    patientId: "PATIENTID-0010",
    invoiceId: "INVOICEID-0010",
    balance: `balance-$10`,
    dueDate: "2026-09-11",
    agingBucket: `agingBucket-$10`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0011",
    patientId: "PATIENTID-0011",
    invoiceId: "INVOICEID-0011",
    balance: `balance-$11`,
    dueDate: "2026-09-12",
    agingBucket: `agingBucket-$11`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0012",
    patientId: "PATIENTID-0012",
    invoiceId: "INVOICEID-0012",
    balance: `balance-$12`,
    dueDate: "2026-09-13",
    agingBucket: `agingBucket-$12`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0013",
    patientId: "PATIENTID-0013",
    invoiceId: "INVOICEID-0013",
    balance: `balance-$13`,
    dueDate: "2026-09-14",
    agingBucket: `agingBucket-$13`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0014",
    patientId: "PATIENTID-0014",
    invoiceId: "INVOICEID-0014",
    balance: `balance-$14`,
    dueDate: "2026-09-15",
    agingBucket: `agingBucket-$14`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0015",
    patientId: "PATIENTID-0015",
    invoiceId: "INVOICEID-0015",
    balance: `balance-$15`,
    dueDate: "2026-09-16",
    agingBucket: `agingBucket-$15`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0016",
    patientId: "PATIENTID-0016",
    invoiceId: "INVOICEID-0016",
    balance: `balance-$16`,
    dueDate: "2026-09-17",
    agingBucket: `agingBucket-$16`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0017",
    patientId: "PATIENTID-0017",
    invoiceId: "INVOICEID-0017",
    balance: `balance-$17`,
    dueDate: "2026-09-18",
    agingBucket: `agingBucket-$17`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0018",
    patientId: "PATIENTID-0018",
    invoiceId: "INVOICEID-0018",
    balance: `balance-$18`,
    dueDate: "2026-09-19",
    agingBucket: `agingBucket-$18`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0019",
    patientId: "PATIENTID-0019",
    invoiceId: "INVOICEID-0019",
    balance: `balance-$19`,
    dueDate: "2026-09-20",
    agingBucket: `agingBucket-$19`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0020",
    patientId: "PATIENTID-0020",
    invoiceId: "INVOICEID-0020",
    balance: `balance-$20`,
    dueDate: "2026-09-21",
    agingBucket: `agingBucket-$20`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0021",
    patientId: "PATIENTID-0021",
    invoiceId: "INVOICEID-0021",
    balance: `balance-$21`,
    dueDate: "2026-09-22",
    agingBucket: `agingBucket-$21`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0022",
    patientId: "PATIENTID-0022",
    invoiceId: "INVOICEID-0022",
    balance: `balance-$22`,
    dueDate: "2026-09-23",
    agingBucket: `agingBucket-$22`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0023",
    patientId: "PATIENTID-0023",
    invoiceId: "INVOICEID-0023",
    balance: `balance-$23`,
    dueDate: "2026-09-24",
    agingBucket: `agingBucket-$23`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0024",
    patientId: "PATIENTID-0024",
    invoiceId: "INVOICEID-0024",
    balance: `balance-$24`,
    dueDate: "2026-09-25",
    agingBucket: `agingBucket-$24`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0025",
    patientId: "PATIENTID-0025",
    invoiceId: "INVOICEID-0025",
    balance: `balance-$25`,
    dueDate: "2026-09-26",
    agingBucket: `agingBucket-$25`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0026",
    patientId: "PATIENTID-0026",
    invoiceId: "INVOICEID-0026",
    balance: `balance-$26`,
    dueDate: "2026-09-27",
    agingBucket: `agingBucket-$26`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0027",
    patientId: "PATIENTID-0027",
    invoiceId: "INVOICEID-0027",
    balance: `balance-$27`,
    dueDate: "2026-09-28",
    agingBucket: `agingBucket-$27`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0028",
    patientId: "PATIENTID-0028",
    invoiceId: "INVOICEID-0028",
    balance: `balance-$28`,
    dueDate: "2026-09-01",
    agingBucket: `agingBucket-$28`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0029",
    patientId: "PATIENTID-0029",
    invoiceId: "INVOICEID-0029",
    balance: `balance-$29`,
    dueDate: "2026-09-02",
    agingBucket: `agingBucket-$29`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0030",
    patientId: "PATIENTID-0030",
    invoiceId: "INVOICEID-0030",
    balance: `balance-$30`,
    dueDate: "2026-09-03",
    agingBucket: `agingBucket-$30`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0031",
    patientId: "PATIENTID-0031",
    invoiceId: "INVOICEID-0031",
    balance: `balance-$31`,
    dueDate: "2026-09-04",
    agingBucket: `agingBucket-$31`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0032",
    patientId: "PATIENTID-0032",
    invoiceId: "INVOICEID-0032",
    balance: `balance-$32`,
    dueDate: "2026-09-05",
    agingBucket: `agingBucket-$32`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0033",
    patientId: "PATIENTID-0033",
    invoiceId: "INVOICEID-0033",
    balance: `balance-$33`,
    dueDate: "2026-09-06",
    agingBucket: `agingBucket-$33`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0034",
    patientId: "PATIENTID-0034",
    invoiceId: "INVOICEID-0034",
    balance: `balance-$34`,
    dueDate: "2026-09-07",
    agingBucket: `agingBucket-$34`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0035",
    patientId: "PATIENTID-0035",
    invoiceId: "INVOICEID-0035",
    balance: `balance-$35`,
    dueDate: "2026-09-08",
    agingBucket: `agingBucket-$35`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0036",
    patientId: "PATIENTID-0036",
    invoiceId: "INVOICEID-0036",
    balance: `balance-$36`,
    dueDate: "2026-09-09",
    agingBucket: `agingBucket-$36`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0037",
    patientId: "PATIENTID-0037",
    invoiceId: "INVOICEID-0037",
    balance: `balance-$37`,
    dueDate: "2026-09-10",
    agingBucket: `agingBucket-$37`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0038",
    patientId: "PATIENTID-0038",
    invoiceId: "INVOICEID-0038",
    balance: `balance-$38`,
    dueDate: "2026-09-11",
    agingBucket: `agingBucket-$38`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0039",
    patientId: "PATIENTID-0039",
    invoiceId: "INVOICEID-0039",
    balance: `balance-$39`,
    dueDate: "2026-09-12",
    agingBucket: `agingBucket-$39`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0040",
    patientId: "PATIENTID-0040",
    invoiceId: "INVOICEID-0040",
    balance: `balance-$40`,
    dueDate: "2026-09-13",
    agingBucket: `agingBucket-$40`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0041",
    patientId: "PATIENTID-0041",
    invoiceId: "INVOICEID-0041",
    balance: `balance-$41`,
    dueDate: "2026-09-14",
    agingBucket: `agingBucket-$41`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0042",
    patientId: "PATIENTID-0042",
    invoiceId: "INVOICEID-0042",
    balance: `balance-$42`,
    dueDate: "2026-09-15",
    agingBucket: `agingBucket-$42`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0043",
    patientId: "PATIENTID-0043",
    invoiceId: "INVOICEID-0043",
    balance: `balance-$43`,
    dueDate: "2026-09-16",
    agingBucket: `agingBucket-$43`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0044",
    patientId: "PATIENTID-0044",
    invoiceId: "INVOICEID-0044",
    balance: `balance-$44`,
    dueDate: "2026-09-17",
    agingBucket: `agingBucket-$44`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0045",
    patientId: "PATIENTID-0045",
    invoiceId: "INVOICEID-0045",
    balance: `balance-$45`,
    dueDate: "2026-09-18",
    agingBucket: `agingBucket-$45`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0046",
    patientId: "PATIENTID-0046",
    invoiceId: "INVOICEID-0046",
    balance: `balance-$46`,
    dueDate: "2026-09-19",
    agingBucket: `agingBucket-$46`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0047",
    patientId: "PATIENTID-0047",
    invoiceId: "INVOICEID-0047",
    balance: `balance-$47`,
    dueDate: "2026-09-20",
    agingBucket: `agingBucket-$47`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0048",
    patientId: "PATIENTID-0048",
    invoiceId: "INVOICEID-0048",
    balance: `balance-$48`,
    dueDate: "2026-09-21",
    agingBucket: `agingBucket-$48`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0049",
    patientId: "PATIENTID-0049",
    invoiceId: "INVOICEID-0049",
    balance: `balance-$49`,
    dueDate: "2026-09-22",
    agingBucket: `agingBucket-$49`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0050",
    patientId: "PATIENTID-0050",
    invoiceId: "INVOICEID-0050",
    balance: `balance-$50`,
    dueDate: "2026-09-23",
    agingBucket: `agingBucket-$50`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0051",
    patientId: "PATIENTID-0051",
    invoiceId: "INVOICEID-0051",
    balance: `balance-$51`,
    dueDate: "2026-09-24",
    agingBucket: `agingBucket-$51`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0052",
    patientId: "PATIENTID-0052",
    invoiceId: "INVOICEID-0052",
    balance: `balance-$52`,
    dueDate: "2026-09-25",
    agingBucket: `agingBucket-$52`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0053",
    patientId: "PATIENTID-0053",
    invoiceId: "INVOICEID-0053",
    balance: `balance-$53`,
    dueDate: "2026-09-26",
    agingBucket: `agingBucket-$53`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0054",
    patientId: "PATIENTID-0054",
    invoiceId: "INVOICEID-0054",
    balance: `balance-$54`,
    dueDate: "2026-09-27",
    agingBucket: `agingBucket-$54`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0055",
    patientId: "PATIENTID-0055",
    invoiceId: "INVOICEID-0055",
    balance: `balance-$55`,
    dueDate: "2026-09-28",
    agingBucket: `agingBucket-$55`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0056",
    patientId: "PATIENTID-0056",
    invoiceId: "INVOICEID-0056",
    balance: `balance-$56`,
    dueDate: "2026-09-01",
    agingBucket: `agingBucket-$56`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0057",
    patientId: "PATIENTID-0057",
    invoiceId: "INVOICEID-0057",
    balance: `balance-$57`,
    dueDate: "2026-09-02",
    agingBucket: `agingBucket-$57`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0058",
    patientId: "PATIENTID-0058",
    invoiceId: "INVOICEID-0058",
    balance: `balance-$58`,
    dueDate: "2026-09-03",
    agingBucket: `agingBucket-$58`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0059",
    patientId: "PATIENTID-0059",
    invoiceId: "INVOICEID-0059",
    balance: `balance-$59`,
    dueDate: "2026-09-04",
    agingBucket: `agingBucket-$59`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    accountId: "ACCOUNTID-0060",
    patientId: "PATIENTID-0060",
    invoiceId: "INVOICEID-0060",
    balance: `balance-$60`,
    dueDate: "2026-09-05",
    agingBucket: `agingBucket-$60`,
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findAccountsReceivableById(records, id) {
  return records.find(record => record.accountId === id) ?? null;
}
export function filterAccountsReceivable(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchAccountsReceivable(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortAccountsReceivable(records, field = "accountId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateAccountsReceivable(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeAccountsReceivable(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateAccountsReceivable(records, id, patch = {}) {
  return records.map(record => record.accountId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeAccountsReceivable(records, id) {
  return records.filter(record => record.accountId !== id);
}
export function upsertAccountsReceivable(records, record) {
  const existing = findAccountsReceivableById(records, record.accountId);
  return existing ? updateAccountsReceivable(records, record.accountId, record) : [...records, normalizeAccountsReceivable(record)];
}
export function groupAccountsReceivableBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countAccountsReceivableBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupAccountsReceivableBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapAccountsReceivableToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.accountId, label: String(record[labelField] ?? record.accountId) }));
}
export function mergeAccountsReceivableLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.accountId === record.accountId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditAccountsReceivableChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateAccountsReceivableCompleteness(record = {}) {
  const required = ["accountId", "patientId", "invoiceId", "balance", "dueDate"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1AccountsReceivable(record = {}) {
  const score = [record.patientId, record.invoiceId].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2AccountsReceivable(record = {}) {
  const score = [record.invoiceId, record.balance].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3AccountsReceivable(record = {}) {
  const score = [record.balance, record.dueDate].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4AccountsReceivable(record = {}) {
  const score = [record.dueDate, record.agingBucket].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5AccountsReceivable(record = {}) {
  const score = [record.agingBucket, record.status].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6AccountsReceivable(record = {}) {
  const score = [record.status, record.accountId].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7AccountsReceivable(record = {}) {
  const score = [record.accountId, record.patientId].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8AccountsReceivable(record = {}) {
  const score = [record.patientId, record.invoiceId].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9AccountsReceivable(record = {}) {
  const score = [record.invoiceId, record.balance].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10AccountsReceivable(record = {}) {
  const score = [record.balance, record.dueDate].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11AccountsReceivable(record = {}) {
  const score = [record.dueDate, record.agingBucket].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12AccountsReceivable(record = {}) {
  const score = [record.agingBucket, record.status].filter(Boolean).length;
  return { rule: "accounts_receivable-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
