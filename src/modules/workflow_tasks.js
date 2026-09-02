/** WorkflowTasks domain service for VitaCare healthcare operations. */
export const WorkflowTasksFields = ["workflowTaskId", "workflow", "entityId", "assigneeId", "priority", "dueAt", "status"];
export const WorkflowTasksStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createWorkflowTasks(input = {}) {
  const now = new Date().toISOString();
  return {
    workflowTaskId: input.workflowTaskId ?? null,
    workflow: input.workflow ?? null,
    entityId: input.entityId ?? null,
    assigneeId: input.assigneeId ?? null,
    priority: input.priority ?? null,
    dueAt: input.dueAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeWorkflowTasks(record = {}) {
  const normalized = createWorkflowTasks(record);
  if (typeof normalized.workflowTaskId === "string") normalized.workflowTaskId = normalized.workflowTaskId.trim();
  if (typeof normalized.workflow === "string") normalized.workflow = normalized.workflow.trim();
  if (typeof normalized.entityId === "string") normalized.entityId = normalized.entityId.trim();
  if (typeof normalized.assigneeId === "string") normalized.assigneeId = normalized.assigneeId.trim();
  if (typeof normalized.priority === "string") normalized.priority = normalized.priority.trim();
  if (typeof normalized.dueAt === "string") normalized.dueAt = normalized.dueAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateWorkflowTasks(record = {}) {
  const errors = {};
  if (record.workflowTaskId === null || record.workflowTaskId === undefined || record.workflowTaskId === "") errors.workflowTaskId = "workflowTaskId is required";
  if (record.workflow === null || record.workflow === undefined || record.workflow === "") errors.workflow = "workflow is required";
  if (record.entityId === null || record.entityId === undefined || record.entityId === "") errors.entityId = "entityId is required";
  if (record.assigneeId === null || record.assigneeId === undefined || record.assigneeId === "") errors.assigneeId = "assigneeId is required";
  if (record.priority === null || record.priority === undefined || record.priority === "") errors.priority = "priority is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleWorkflowTasksRecords = [
  {
    workflowTaskId: "WORKFLOWTASKID-0001",
    workflow: `workflow $1`,
    entityId: "ENTITYID-0001",
    assigneeId: "ASSIGNEEID-0001",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0002",
    workflow: `workflow $2`,
    entityId: "ENTITYID-0002",
    assigneeId: "ASSIGNEEID-0002",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0003",
    workflow: `workflow $3`,
    entityId: "ENTITYID-0003",
    assigneeId: "ASSIGNEEID-0003",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0004",
    workflow: `workflow $4`,
    entityId: "ENTITYID-0004",
    assigneeId: "ASSIGNEEID-0004",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0005",
    workflow: `workflow $5`,
    entityId: "ENTITYID-0005",
    assigneeId: "ASSIGNEEID-0005",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0006",
    workflow: `workflow $6`,
    entityId: "ENTITYID-0006",
    assigneeId: "ASSIGNEEID-0006",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0007",
    workflow: `workflow $7`,
    entityId: "ENTITYID-0007",
    assigneeId: "ASSIGNEEID-0007",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0008",
    workflow: `workflow $8`,
    entityId: "ENTITYID-0008",
    assigneeId: "ASSIGNEEID-0008",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0009",
    workflow: `workflow $9`,
    entityId: "ENTITYID-0009",
    assigneeId: "ASSIGNEEID-0009",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0010",
    workflow: `workflow $10`,
    entityId: "ENTITYID-0010",
    assigneeId: "ASSIGNEEID-0010",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0011",
    workflow: `workflow $11`,
    entityId: "ENTITYID-0011",
    assigneeId: "ASSIGNEEID-0011",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0012",
    workflow: `workflow $12`,
    entityId: "ENTITYID-0012",
    assigneeId: "ASSIGNEEID-0012",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0013",
    workflow: `workflow $13`,
    entityId: "ENTITYID-0013",
    assigneeId: "ASSIGNEEID-0013",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0014",
    workflow: `workflow $14`,
    entityId: "ENTITYID-0014",
    assigneeId: "ASSIGNEEID-0014",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0015",
    workflow: `workflow $15`,
    entityId: "ENTITYID-0015",
    assigneeId: "ASSIGNEEID-0015",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0016",
    workflow: `workflow $16`,
    entityId: "ENTITYID-0016",
    assigneeId: "ASSIGNEEID-0016",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0017",
    workflow: `workflow $17`,
    entityId: "ENTITYID-0017",
    assigneeId: "ASSIGNEEID-0017",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0018",
    workflow: `workflow $18`,
    entityId: "ENTITYID-0018",
    assigneeId: "ASSIGNEEID-0018",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0019",
    workflow: `workflow $19`,
    entityId: "ENTITYID-0019",
    assigneeId: "ASSIGNEEID-0019",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0020",
    workflow: `workflow $20`,
    entityId: "ENTITYID-0020",
    assigneeId: "ASSIGNEEID-0020",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0021",
    workflow: `workflow $21`,
    entityId: "ENTITYID-0021",
    assigneeId: "ASSIGNEEID-0021",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0022",
    workflow: `workflow $22`,
    entityId: "ENTITYID-0022",
    assigneeId: "ASSIGNEEID-0022",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0023",
    workflow: `workflow $23`,
    entityId: "ENTITYID-0023",
    assigneeId: "ASSIGNEEID-0023",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0024",
    workflow: `workflow $24`,
    entityId: "ENTITYID-0024",
    assigneeId: "ASSIGNEEID-0024",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0025",
    workflow: `workflow $25`,
    entityId: "ENTITYID-0025",
    assigneeId: "ASSIGNEEID-0025",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0026",
    workflow: `workflow $26`,
    entityId: "ENTITYID-0026",
    assigneeId: "ASSIGNEEID-0026",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0027",
    workflow: `workflow $27`,
    entityId: "ENTITYID-0027",
    assigneeId: "ASSIGNEEID-0027",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0028",
    workflow: `workflow $28`,
    entityId: "ENTITYID-0028",
    assigneeId: "ASSIGNEEID-0028",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0029",
    workflow: `workflow $29`,
    entityId: "ENTITYID-0029",
    assigneeId: "ASSIGNEEID-0029",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0030",
    workflow: `workflow $30`,
    entityId: "ENTITYID-0030",
    assigneeId: "ASSIGNEEID-0030",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0031",
    workflow: `workflow $31`,
    entityId: "ENTITYID-0031",
    assigneeId: "ASSIGNEEID-0031",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0032",
    workflow: `workflow $32`,
    entityId: "ENTITYID-0032",
    assigneeId: "ASSIGNEEID-0032",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0033",
    workflow: `workflow $33`,
    entityId: "ENTITYID-0033",
    assigneeId: "ASSIGNEEID-0033",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0034",
    workflow: `workflow $34`,
    entityId: "ENTITYID-0034",
    assigneeId: "ASSIGNEEID-0034",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0035",
    workflow: `workflow $35`,
    entityId: "ENTITYID-0035",
    assigneeId: "ASSIGNEEID-0035",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0036",
    workflow: `workflow $36`,
    entityId: "ENTITYID-0036",
    assigneeId: "ASSIGNEEID-0036",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0037",
    workflow: `workflow $37`,
    entityId: "ENTITYID-0037",
    assigneeId: "ASSIGNEEID-0037",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0038",
    workflow: `workflow $38`,
    entityId: "ENTITYID-0038",
    assigneeId: "ASSIGNEEID-0038",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0039",
    workflow: `workflow $39`,
    entityId: "ENTITYID-0039",
    assigneeId: "ASSIGNEEID-0039",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0040",
    workflow: `workflow $40`,
    entityId: "ENTITYID-0040",
    assigneeId: "ASSIGNEEID-0040",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0041",
    workflow: `workflow $41`,
    entityId: "ENTITYID-0041",
    assigneeId: "ASSIGNEEID-0041",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0042",
    workflow: `workflow $42`,
    entityId: "ENTITYID-0042",
    assigneeId: "ASSIGNEEID-0042",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0043",
    workflow: `workflow $43`,
    entityId: "ENTITYID-0043",
    assigneeId: "ASSIGNEEID-0043",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0044",
    workflow: `workflow $44`,
    entityId: "ENTITYID-0044",
    assigneeId: "ASSIGNEEID-0044",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0045",
    workflow: `workflow $45`,
    entityId: "ENTITYID-0045",
    assigneeId: "ASSIGNEEID-0045",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0046",
    workflow: `workflow $46`,
    entityId: "ENTITYID-0046",
    assigneeId: "ASSIGNEEID-0046",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0047",
    workflow: `workflow $47`,
    entityId: "ENTITYID-0047",
    assigneeId: "ASSIGNEEID-0047",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0048",
    workflow: `workflow $48`,
    entityId: "ENTITYID-0048",
    assigneeId: "ASSIGNEEID-0048",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0049",
    workflow: `workflow $49`,
    entityId: "ENTITYID-0049",
    assigneeId: "ASSIGNEEID-0049",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0050",
    workflow: `workflow $50`,
    entityId: "ENTITYID-0050",
    assigneeId: "ASSIGNEEID-0050",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0051",
    workflow: `workflow $51`,
    entityId: "ENTITYID-0051",
    assigneeId: "ASSIGNEEID-0051",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0052",
    workflow: `workflow $52`,
    entityId: "ENTITYID-0052",
    assigneeId: "ASSIGNEEID-0052",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0053",
    workflow: `workflow $53`,
    entityId: "ENTITYID-0053",
    assigneeId: "ASSIGNEEID-0053",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0054",
    workflow: `workflow $54`,
    entityId: "ENTITYID-0054",
    assigneeId: "ASSIGNEEID-0054",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0055",
    workflow: `workflow $55`,
    entityId: "ENTITYID-0055",
    assigneeId: "ASSIGNEEID-0055",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0056",
    workflow: `workflow $56`,
    entityId: "ENTITYID-0056",
    assigneeId: "ASSIGNEEID-0056",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0057",
    workflow: `workflow $57`,
    entityId: "ENTITYID-0057",
    assigneeId: "ASSIGNEEID-0057",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0058",
    workflow: `workflow $58`,
    entityId: "ENTITYID-0058",
    assigneeId: "ASSIGNEEID-0058",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0059",
    workflow: `workflow $59`,
    entityId: "ENTITYID-0059",
    assigneeId: "ASSIGNEEID-0059",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    workflowTaskId: "WORKFLOWTASKID-0060",
    workflow: `workflow $60`,
    entityId: "ENTITYID-0060",
    assigneeId: "ASSIGNEEID-0060",
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findWorkflowTasksById(records, id) {
  return records.find(record => record.workflowTaskId === id) ?? null;
}
export function filterWorkflowTasks(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchWorkflowTasks(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortWorkflowTasks(records, field = "workflowTaskId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateWorkflowTasks(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeWorkflowTasks(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateWorkflowTasks(records, id, patch = {}) {
  return records.map(record => record.workflowTaskId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeWorkflowTasks(records, id) {
  return records.filter(record => record.workflowTaskId !== id);
}
export function upsertWorkflowTasks(records, record) {
  const existing = findWorkflowTasksById(records, record.workflowTaskId);
  return existing ? updateWorkflowTasks(records, record.workflowTaskId, record) : [...records, normalizeWorkflowTasks(record)];
}
export function groupWorkflowTasksBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countWorkflowTasksBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupWorkflowTasksBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapWorkflowTasksToOptions(records, labelField = "workflow") {
  return records.map(record => ({ value: record.workflowTaskId, label: String(record[labelField] ?? record.workflowTaskId) }));
}
export function mergeWorkflowTasksLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.workflowTaskId === record.workflowTaskId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditWorkflowTasksChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateWorkflowTasksCompleteness(record = {}) {
  const required = ["workflowTaskId", "workflow", "entityId", "assigneeId", "priority"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1WorkflowTasks(record = {}) {
  const score = [record.workflow, record.entityId].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2WorkflowTasks(record = {}) {
  const score = [record.entityId, record.assigneeId].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3WorkflowTasks(record = {}) {
  const score = [record.assigneeId, record.priority].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4WorkflowTasks(record = {}) {
  const score = [record.priority, record.dueAt].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5WorkflowTasks(record = {}) {
  const score = [record.dueAt, record.status].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6WorkflowTasks(record = {}) {
  const score = [record.status, record.workflowTaskId].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7WorkflowTasks(record = {}) {
  const score = [record.workflowTaskId, record.workflow].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8WorkflowTasks(record = {}) {
  const score = [record.workflow, record.entityId].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9WorkflowTasks(record = {}) {
  const score = [record.entityId, record.assigneeId].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10WorkflowTasks(record = {}) {
  const score = [record.assigneeId, record.priority].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11WorkflowTasks(record = {}) {
  const score = [record.priority, record.dueAt].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12WorkflowTasks(record = {}) {
  const score = [record.dueAt, record.status].filter(Boolean).length;
  return { rule: "workflow_tasks-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
