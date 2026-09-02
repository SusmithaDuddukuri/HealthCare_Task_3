/** NursingTasks domain service for VitaCare healthcare operations. */
export const NursingTasksFields = ["taskId", "patientId", "nurseId", "task", "priority", "dueAt", "status"];
export const NursingTasksStatuses = ["Active", "Pending", "Completed", "Cancelled", "Archived"];
export function createNursingTasks(input = {}) {
  const now = new Date().toISOString();
  return {
    taskId: input.taskId ?? null,
    patientId: input.patientId ?? null,
    nurseId: input.nurseId ?? null,
    task: input.task ?? null,
    priority: input.priority ?? null,
    dueAt: input.dueAt ?? null,
    status: input.status ?? null,
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  };
}
export function normalizeNursingTasks(record = {}) {
  const normalized = createNursingTasks(record);
  if (typeof normalized.taskId === "string") normalized.taskId = normalized.taskId.trim();
  if (typeof normalized.patientId === "string") normalized.patientId = normalized.patientId.trim();
  if (typeof normalized.nurseId === "string") normalized.nurseId = normalized.nurseId.trim();
  if (typeof normalized.task === "string") normalized.task = normalized.task.trim();
  if (typeof normalized.priority === "string") normalized.priority = normalized.priority.trim();
  if (typeof normalized.dueAt === "string") normalized.dueAt = normalized.dueAt.trim();
  if (typeof normalized.status === "string") normalized.status = normalized.status.trim();
  return normalized;
}
export function validateNursingTasks(record = {}) {
  const errors = {};
  if (record.taskId === null || record.taskId === undefined || record.taskId === "") errors.taskId = "taskId is required";
  if (record.patientId === null || record.patientId === undefined || record.patientId === "") errors.patientId = "patientId is required";
  if (record.nurseId === null || record.nurseId === undefined || record.nurseId === "") errors.nurseId = "nurseId is required";
  if (record.task === null || record.task === undefined || record.task === "") errors.task = "task is required";
  if (record.priority === null || record.priority === undefined || record.priority === "") errors.priority = "priority is required";
  return { valid: Object.keys(errors).length === 0, errors };
}
export const sampleNursingTasksRecords = [
  {
    taskId: "TASKID-0001",
    patientId: "PATIENTID-0001",
    nurseId: "NURSEID-0001",
    task: `task-$1`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0002",
    patientId: "PATIENTID-0002",
    nurseId: "NURSEID-0002",
    task: `task-$2`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0003",
    patientId: "PATIENTID-0003",
    nurseId: "NURSEID-0003",
    task: `task-$3`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0004",
    patientId: "PATIENTID-0004",
    nurseId: "NURSEID-0004",
    task: `task-$4`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0005",
    patientId: "PATIENTID-0005",
    nurseId: "NURSEID-0005",
    task: `task-$5`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0006",
    patientId: "PATIENTID-0006",
    nurseId: "NURSEID-0006",
    task: `task-$6`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0007",
    patientId: "PATIENTID-0007",
    nurseId: "NURSEID-0007",
    task: `task-$7`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0008",
    patientId: "PATIENTID-0008",
    nurseId: "NURSEID-0008",
    task: `task-$8`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0009",
    patientId: "PATIENTID-0009",
    nurseId: "NURSEID-0009",
    task: `task-$9`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0010",
    patientId: "PATIENTID-0010",
    nurseId: "NURSEID-0010",
    task: `task-$10`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0011",
    patientId: "PATIENTID-0011",
    nurseId: "NURSEID-0011",
    task: `task-$11`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0012",
    patientId: "PATIENTID-0012",
    nurseId: "NURSEID-0012",
    task: `task-$12`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0013",
    patientId: "PATIENTID-0013",
    nurseId: "NURSEID-0013",
    task: `task-$13`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0014",
    patientId: "PATIENTID-0014",
    nurseId: "NURSEID-0014",
    task: `task-$14`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0015",
    patientId: "PATIENTID-0015",
    nurseId: "NURSEID-0015",
    task: `task-$15`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0016",
    patientId: "PATIENTID-0016",
    nurseId: "NURSEID-0016",
    task: `task-$16`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0017",
    patientId: "PATIENTID-0017",
    nurseId: "NURSEID-0017",
    task: `task-$17`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0018",
    patientId: "PATIENTID-0018",
    nurseId: "NURSEID-0018",
    task: `task-$18`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0019",
    patientId: "PATIENTID-0019",
    nurseId: "NURSEID-0019",
    task: `task-$19`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0020",
    patientId: "PATIENTID-0020",
    nurseId: "NURSEID-0020",
    task: `task-$20`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0021",
    patientId: "PATIENTID-0021",
    nurseId: "NURSEID-0021",
    task: `task-$21`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0022",
    patientId: "PATIENTID-0022",
    nurseId: "NURSEID-0022",
    task: `task-$22`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0023",
    patientId: "PATIENTID-0023",
    nurseId: "NURSEID-0023",
    task: `task-$23`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0024",
    patientId: "PATIENTID-0024",
    nurseId: "NURSEID-0024",
    task: `task-$24`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0025",
    patientId: "PATIENTID-0025",
    nurseId: "NURSEID-0025",
    task: `task-$25`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0026",
    patientId: "PATIENTID-0026",
    nurseId: "NURSEID-0026",
    task: `task-$26`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0027",
    patientId: "PATIENTID-0027",
    nurseId: "NURSEID-0027",
    task: `task-$27`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0028",
    patientId: "PATIENTID-0028",
    nurseId: "NURSEID-0028",
    task: `task-$28`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0029",
    patientId: "PATIENTID-0029",
    nurseId: "NURSEID-0029",
    task: `task-$29`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0030",
    patientId: "PATIENTID-0030",
    nurseId: "NURSEID-0030",
    task: `task-$30`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0031",
    patientId: "PATIENTID-0031",
    nurseId: "NURSEID-0031",
    task: `task-$31`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0032",
    patientId: "PATIENTID-0032",
    nurseId: "NURSEID-0032",
    task: `task-$32`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0033",
    patientId: "PATIENTID-0033",
    nurseId: "NURSEID-0033",
    task: `task-$33`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-06",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$06T09:00:00.000Z`,
    updatedAt: `2026-08-$06T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0034",
    patientId: "PATIENTID-0034",
    nurseId: "NURSEID-0034",
    task: `task-$34`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-07",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$07T09:00:00.000Z`,
    updatedAt: `2026-08-$07T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0035",
    patientId: "PATIENTID-0035",
    nurseId: "NURSEID-0035",
    task: `task-$35`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-08",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$08T09:00:00.000Z`,
    updatedAt: `2026-08-$08T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0036",
    patientId: "PATIENTID-0036",
    nurseId: "NURSEID-0036",
    task: `task-$36`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-09",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$09T09:00:00.000Z`,
    updatedAt: `2026-08-$09T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0037",
    patientId: "PATIENTID-0037",
    nurseId: "NURSEID-0037",
    task: `task-$37`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-10",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$10T09:00:00.000Z`,
    updatedAt: `2026-08-$10T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0038",
    patientId: "PATIENTID-0038",
    nurseId: "NURSEID-0038",
    task: `task-$38`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-11",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$11T09:00:00.000Z`,
    updatedAt: `2026-08-$11T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0039",
    patientId: "PATIENTID-0039",
    nurseId: "NURSEID-0039",
    task: `task-$39`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-12",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$12T09:00:00.000Z`,
    updatedAt: `2026-08-$12T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0040",
    patientId: "PATIENTID-0040",
    nurseId: "NURSEID-0040",
    task: `task-$40`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-13",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$13T09:00:00.000Z`,
    updatedAt: `2026-08-$13T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0041",
    patientId: "PATIENTID-0041",
    nurseId: "NURSEID-0041",
    task: `task-$41`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-14",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$14T09:00:00.000Z`,
    updatedAt: `2026-08-$14T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0042",
    patientId: "PATIENTID-0042",
    nurseId: "NURSEID-0042",
    task: `task-$42`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-15",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$15T09:00:00.000Z`,
    updatedAt: `2026-08-$15T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0043",
    patientId: "PATIENTID-0043",
    nurseId: "NURSEID-0043",
    task: `task-$43`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-16",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$16T09:00:00.000Z`,
    updatedAt: `2026-08-$16T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0044",
    patientId: "PATIENTID-0044",
    nurseId: "NURSEID-0044",
    task: `task-$44`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-17",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$17T09:00:00.000Z`,
    updatedAt: `2026-08-$17T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0045",
    patientId: "PATIENTID-0045",
    nurseId: "NURSEID-0045",
    task: `task-$45`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-18",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$18T09:00:00.000Z`,
    updatedAt: `2026-08-$18T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0046",
    patientId: "PATIENTID-0046",
    nurseId: "NURSEID-0046",
    task: `task-$46`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-19",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$19T09:00:00.000Z`,
    updatedAt: `2026-08-$19T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0047",
    patientId: "PATIENTID-0047",
    nurseId: "NURSEID-0047",
    task: `task-$47`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-20",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$20T09:00:00.000Z`,
    updatedAt: `2026-08-$20T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0048",
    patientId: "PATIENTID-0048",
    nurseId: "NURSEID-0048",
    task: `task-$48`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-21",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$21T09:00:00.000Z`,
    updatedAt: `2026-08-$21T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0049",
    patientId: "PATIENTID-0049",
    nurseId: "NURSEID-0049",
    task: `task-$49`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-22",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$22T09:00:00.000Z`,
    updatedAt: `2026-08-$22T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0050",
    patientId: "PATIENTID-0050",
    nurseId: "NURSEID-0050",
    task: `task-$50`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-23",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$23T09:00:00.000Z`,
    updatedAt: `2026-08-$23T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0051",
    patientId: "PATIENTID-0051",
    nurseId: "NURSEID-0051",
    task: `task-$51`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-24",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$24T09:00:00.000Z`,
    updatedAt: `2026-08-$24T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0052",
    patientId: "PATIENTID-0052",
    nurseId: "NURSEID-0052",
    task: `task-$52`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-25",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$25T09:00:00.000Z`,
    updatedAt: `2026-08-$25T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0053",
    patientId: "PATIENTID-0053",
    nurseId: "NURSEID-0053",
    task: `task-$53`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-26",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$26T09:00:00.000Z`,
    updatedAt: `2026-08-$26T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0054",
    patientId: "PATIENTID-0054",
    nurseId: "NURSEID-0054",
    task: `task-$54`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-27",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$27T09:00:00.000Z`,
    updatedAt: `2026-08-$27T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0055",
    patientId: "PATIENTID-0055",
    nurseId: "NURSEID-0055",
    task: `task-$55`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-28",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$28T09:00:00.000Z`,
    updatedAt: `2026-08-$28T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0056",
    patientId: "PATIENTID-0056",
    nurseId: "NURSEID-0056",
    task: `task-$56`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-01",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$01T09:00:00.000Z`,
    updatedAt: `2026-08-$01T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0057",
    patientId: "PATIENTID-0057",
    nurseId: "NURSEID-0057",
    task: `task-$57`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-02",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$02T09:00:00.000Z`,
    updatedAt: `2026-08-$02T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0058",
    patientId: "PATIENTID-0058",
    nurseId: "NURSEID-0058",
    task: `task-$58`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-03",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$03T09:00:00.000Z`,
    updatedAt: `2026-08-$03T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0059",
    patientId: "PATIENTID-0059",
    nurseId: "NURSEID-0059",
    task: `task-$59`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-04",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$04T09:00:00.000Z`,
    updatedAt: `2026-08-$04T10:00:00.000Z`,
  },
  {
    taskId: "TASKID-0060",
    patientId: "PATIENTID-0060",
    nurseId: "NURSEID-0060",
    task: `task-$60`,
    priority: ["Low","Medium","High","Critical"][i % 4],
    dueAt: "2026-09-05",
    status: ["Active","Pending","Completed","Cancelled"][i % 4],
    createdAt: `2026-08-$05T09:00:00.000Z`,
    updatedAt: `2026-08-$05T10:00:00.000Z`,
  },
];
export function findNursingTasksById(records, id) {
  return records.find(record => record.taskId === id) ?? null;
}
export function filterNursingTasks(records, predicate = () => true) {
  return records.filter(predicate);
}
export function searchNursingTasks(records, query = "") {
  const term = String(query).trim().toLowerCase();
  if (!term) return [...records];
  return records.filter(record => Object.values(record).some(value => String(value ?? "").toLowerCase().includes(term)));
}
export function sortNursingTasks(records, field = "taskId", direction = "asc") {
  return [...records].sort((a,b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    const result = String(left).localeCompare(String(right), undefined, {numeric:true});
    return direction === "desc" ? -result : result;
  });
}
export function paginateNursingTasks(records, page = 1, pageSize = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const start = (safePage - 1) * safeSize;
  return { items: records.slice(start, start + safeSize), page: safePage, pageSize: safeSize, total: records.length, pages: Math.ceil(records.length / safeSize) };
}
export function summarizeNursingTasks(records) {
  const total = records.length;
  const byStatus = records.reduce((acc, record) => {
    const key = record.status ?? "Unknown"; acc[key] = (acc[key] ?? 0) + 1; return acc;
  }, {});
  return { total, byStatus, first: records[0] ?? null, last: records[total - 1] ?? null };
}
export function updateNursingTasks(records, id, patch = {}) {
  return records.map(record => record.taskId === id ? { ...record, ...patch, updatedAt: new Date().toISOString() } : record);
}
export function removeNursingTasks(records, id) {
  return records.filter(record => record.taskId !== id);
}
export function upsertNursingTasks(records, record) {
  const existing = findNursingTasksById(records, record.taskId);
  return existing ? updateNursingTasks(records, record.taskId, record) : [...records, normalizeNursingTasks(record)];
}
export function groupNursingTasksBy(records, field = "status") {
  return records.reduce((groups, record) => {
    const key = record[field] ?? "Unknown"; (groups[key] ??= []).push(record); return groups;
  }, {});
}
export function countNursingTasksBy(records, field = "status") {
  return Object.fromEntries(Object.entries(groupNursingTasksBy(records, field)).map(([key, values]) => [key, values.length]));
}
export function mapNursingTasksToOptions(records, labelField = "patientId") {
  return records.map(record => ({ value: record.taskId, label: String(record[labelField] ?? record.taskId) }));
}
export function mergeNursingTasksLists(primary = [], secondary = []) {
  const result = [...primary];
  for (const record of secondary) {
    const index = result.findIndex(item => item.taskId === record.taskId);
    if (index >= 0) result[index] = { ...result[index], ...record }; else result.push(record);
  }
  return result;
}
export function auditNursingTasksChange(before, after) {
  const changed = [];
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (JSON.stringify(before?.[key]) !== JSON.stringify(after?.[key])) changed.push({ field: key, before: before?.[key] ?? null, after: after?.[key] ?? null });
  }
  return changed;
}
export function calculateNursingTasksCompleteness(record = {}) {
  const required = ["taskId", "patientId", "nurseId", "task", "priority"];
  const completed = required.filter(field => record[field] !== null && record[field] !== undefined && String(record[field]).trim() !== "").length;
  return { completed, total: required.length, percentage: required.length ? Math.round(completed / required.length * 100) : 100 };
}
export function rule1NursingTasks(record = {}) {
  const score = [record.patientId, record.nurseId].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-1", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule2NursingTasks(record = {}) {
  const score = [record.nurseId, record.task].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-2", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule3NursingTasks(record = {}) {
  const score = [record.task, record.priority].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-3", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule4NursingTasks(record = {}) {
  const score = [record.priority, record.dueAt].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-4", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule5NursingTasks(record = {}) {
  const score = [record.dueAt, record.status].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-5", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule6NursingTasks(record = {}) {
  const score = [record.status, record.taskId].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-6", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule7NursingTasks(record = {}) {
  const score = [record.taskId, record.patientId].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-7", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule8NursingTasks(record = {}) {
  const score = [record.patientId, record.nurseId].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-8", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule9NursingTasks(record = {}) {
  const score = [record.nurseId, record.task].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-9", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule10NursingTasks(record = {}) {
  const score = [record.task, record.priority].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-10", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule11NursingTasks(record = {}) {
  const score = [record.priority, record.dueAt].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-11", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
export function rule12NursingTasks(record = {}) {
  const score = [record.dueAt, record.status].filter(Boolean).length;
  return { rule: "nursing_tasks-rule-12", passed: score > 0, score, message: score > 0 ? "Rule satisfied" : "Review required" };
}
