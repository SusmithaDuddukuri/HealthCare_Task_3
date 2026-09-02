export const DEPARTMENTS = [
  'General Practice',
  'Cardiology',
  'Pediatrics'
];

export const APPT_STATUS = [
  'Scheduled',
  'Checked-In',
  'In Progress',
  'Completed',
  'Cancelled'
];

export const PRIORITIES = ['Routine', 'Urgent'];

export const SEED_PATIENTS = [
  { id: 'pt_01', firstName: 'Maria', lastName: 'Lopez', dob: '1988-03-12', sex: 'F', phone: '555-0142', email: 'maria.lopez@email.com', mrn: 'MRN241', status: 'Active' },
  { id: 'pt_02', firstName: 'James', lastName: 'Okoye', dob: '1975-11-02', sex: 'M', phone: '555-0198', email: 'j.okoye@email.com', mrn: 'MRN242', status: 'Active' },
  { id: 'pt_03', firstName: 'Priya', lastName: 'Shah', dob: '1994-07-21', sex: 'F', phone: '555-0110', email: 'priya.shah@email.com', mrn: 'MRN243', status: 'Active' },
  { id: 'pt_04', firstName: 'Robert', lastName: 'Chen', dob: '1961-01-30', sex: 'M', phone: '555-0177', email: 'rchen@email.com', mrn: 'MRN244', status: 'Active' },
  { id: 'pt_05', firstName: 'Anita', lastName: 'Rao', dob: '1982-05-18', sex: 'F', phone: '555-0165', email: 'anita.rao@email.com', mrn: 'MRN245', status: 'Active' },
  { id: 'pt_06', firstName: 'Daniel', lastName: 'Brown', dob: '1990-09-07', sex: 'M', phone: '555-0134', email: 'daniel.brown@email.com', mrn: 'MRN246', status: 'Pending' }
];

export const SEED_PROVIDERS = [
  { id: 'dr_01', name: 'Dr. Elena Ruiz', specialty: 'General Practice', department: 'General Practice', phone: '555-2001' },
  { id: 'dr_02', name: 'Dr. Marcus Webb', specialty: 'Cardiology', department: 'Cardiology', phone: '555-2002' },
  { id: 'dr_03', name: 'Dr. Hannah Cole', specialty: 'Pediatrics', department: 'Pediatrics', phone: '555-2003' }
];

export const SEED_APPOINTMENTS = [
  { id: 'ap_01', patientId: 'pt_01', providerId: 'dr_01', department: 'General Practice', date: '2026-09-01', time: '09:00', reason: 'Routine checkup', priority: 'Routine', status: 'Scheduled' },
  { id: 'ap_02', patientId: 'pt_02', providerId: 'dr_02', department: 'Cardiology', date: '2026-09-01', time: '10:30', reason: 'Blood pressure follow-up', priority: 'Routine', status: 'Checked-In' },
  { id: 'ap_03', patientId: 'pt_03', providerId: 'dr_03', department: 'Pediatrics', date: '2026-09-01', time: '11:00', reason: 'Sore throat', priority: 'Urgent', status: 'In Progress' },
  { id: 'ap_04', patientId: 'pt_04', providerId: 'dr_01', department: 'General Practice', date: '2026-08-28', time: '14:00', reason: 'Lab review', priority: 'Routine', status: 'Completed' },
  { id: 'ap_05', patientId: 'pt_05', providerId: 'dr_02', department: 'Cardiology', date: '2026-09-02', time: '09:30', reason: 'Follow-up consultation', priority: 'Routine', status: 'Scheduled' },
  { id: 'ap_06', patientId: 'pt_06', providerId: 'dr_01', department: 'General Practice', date: '2026-09-02', time: '13:00', reason: 'New patient consultation', priority: 'Routine', status: 'Scheduled' },
  { id: 'ap_07', patientId: 'pt_01', providerId: 'dr_01', department: 'General Practice', date: '2026-08-25', time: '10:00', reason: 'Medication review', priority: 'Routine', status: 'Completed' },
  { id: 'ap_08', patientId: 'pt_03', providerId: 'dr_03', department: 'Pediatrics', date: '2026-08-30', time: '15:00', reason: 'Follow-up', priority: 'Routine', status: 'Cancelled' }
];

export const SEED_NOTES = [
  { id: 'note_01', patientId: 'pt_01', author: 'Dr. Elena Ruiz', at: '2026-08-20T10:25:00.000Z', body: 'Feeling better after last visit. Continue current plan.' },
  { id: 'note_02', patientId: 'pt_02', author: 'Dr. Marcus Webb', at: '2026-08-15T11:10:00.000Z', body: 'Blood pressure stable. Recheck in a few months.' }
];
