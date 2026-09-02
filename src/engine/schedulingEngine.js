const FLOW = {
  Scheduled: 'Checked-In',
  'Checked-In': 'In Progress',
  'In Progress': 'Completed'
};

export function nextStatus(status) {
  return FLOW[status] || status;
}

export function advanceAppointment(appt) {
  const status = nextStatus(appt.status);
  return { ...appt, status };
}
