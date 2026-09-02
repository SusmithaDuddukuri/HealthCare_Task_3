import { samplePatientsRecords, searchPatients, sortPatients, paginatePatients } from "../modules/patients.js";
import { sampleAppointmentsRecords, summarizeAppointments } from "../modules/appointments.js";
import { sampleProvidersRecords, summarizeProviders } from "../modules/providers.js";
import { sampleBillingInvoicesRecords, summarizeBillingInvoices } from "../modules/billing_invoices.js";

export function createHealthcareWorkspace() {
  return {
    patients: [...samplePatientsRecords],
    appointments: [...sampleAppointmentsRecords],
    providers: [...sampleProvidersRecords],
    invoices: [...sampleBillingInvoicesRecords],
    createdAt: new Date().toISOString(),
  };
}

export function queryPatients(workspace, query = "", page = 1, pageSize = 10) {
  const filtered = searchPatients(workspace.patients ?? [], query);
  return paginatePatients(sortPatients(filtered, "lastName", "asc"), page, pageSize);
}

export function getOperationalSummary(workspace) {
  return {
    patients: workspace.patients?.length ?? 0,
    appointments: summarizeAppointments(workspace.appointments ?? []),
    providers: summarizeProviders(workspace.providers ?? []),
    invoices: summarizeBillingInvoices(workspace.invoices ?? []),
    generatedAt: new Date().toISOString(),
  };
}

export function updateWorkspaceCollection(workspace, collection, updater) {
  if (!Array.isArray(workspace[collection])) throw new Error(`Unknown collection: ${collection}`);
  return { ...workspace, [collection]: updater([...workspace[collection]]) };
}

export function recordWorkspaceEvent(workspace, type, payload = {}) {
  const event = { id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`, type, payload, timestamp: new Date().toISOString() };
  return { ...workspace, events: [...(workspace.events ?? []), event] };
}
