export function appointmentsByStatus(appointments = []) {
  return appointments.reduce((acc, item) => {
    const key = item.status || 'Unknown';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

export function departmentLoad(appointments = [], providers = []) {
  const providerMap = new Map(providers.map(p => [p.id, p]));
  return appointments.reduce((acc, appt) => {
    const provider = providerMap.get(appt.providerId);
    const dept = provider?.department || 'Unassigned';
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});
}

export function occupancyRate(appointments = [], capacity = 1) {
  if (capacity <= 0) return 0;
  return Math.min(100, Math.round((appointments.length / capacity) * 100));
}

export function completionRate(appointments = []) {
  if (!appointments.length) return 0;
  const completed = appointments.filter(a => a.status === 'Completed').length;
  return Math.round((completed / appointments.length) * 100);
}

export function cancellationRate(appointments = []) {
  if (!appointments.length) return 0;
  const cancelled = appointments.filter(a => a.status === 'Cancelled').length;
  return Math.round((cancelled / appointments.length) * 100);
}

export function dailyTimeline(appointments = []) {
  return [...appointments]
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .map((a, index) => ({ order: index + 1, id: a.id, date: a.date, time: a.time, status: a.status }));
}

export function providerUtilization(appointments = [], providers = []) {
  return providers.map(provider => {
    const count = appointments.filter(a => a.providerId === provider.id).length;
    return { providerId: provider.id, provider: provider.name, appointments: count };
  }).sort((a, b) => b.appointments - a.appointments);
}

export function patientVisitCounts(appointments = []) {
  const counts = new Map();
  appointments.forEach(a => counts.set(a.patientId, (counts.get(a.patientId) || 0) + 1));
  return [...counts.entries()].map(([patientId, visits]) => ({ patientId, visits })).sort((a, b) => b.visits - a.visits);
}
