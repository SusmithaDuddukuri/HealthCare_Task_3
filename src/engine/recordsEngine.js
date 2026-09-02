export function createVitalRecord(input = {}) {
  return {
    id: input.id || crypto.randomUUID?.() || `vital-${Date.now()}`,
    patientId: input.patientId || '',
    recordedAt: input.recordedAt || new Date().toISOString(),
    temperature: Number(input.temperature || 0),
    systolic: Number(input.systolic || 0),
    diastolic: Number(input.diastolic || 0),
    heartRate: Number(input.heartRate || 0),
    oxygen: Number(input.oxygen || 0),
    weight: Number(input.weight || 0)
  };
}

export function bloodPressureCategory(systolic, diastolic) {
  if (systolic >= 180 || diastolic >= 120) return 'Hypertensive Crisis';
  if (systolic >= 140 || diastolic >= 90) return 'High Stage 2';
  if (systolic >= 130 || diastolic >= 80) return 'High Stage 1';
  if (systolic >= 120 && diastolic < 80) return 'Elevated';
  return 'Normal';
}

export function validateVitalRecord(vital) {
  const errors = [];
  if (!vital.patientId) errors.push('Patient is required');
  if (vital.temperature && (vital.temperature < 30 || vital.temperature > 45)) errors.push('Temperature is outside valid clinical range');
  if (vital.systolic && vital.diastolic && vital.systolic <= vital.diastolic) errors.push('Systolic pressure should exceed diastolic pressure');
  if (vital.heartRate && (vital.heartRate < 20 || vital.heartRate > 250)) errors.push('Heart rate is outside valid range');
  if (vital.oxygen && (vital.oxygen < 50 || vital.oxygen > 100)) errors.push('Oxygen saturation must be between 50 and 100');
  return { valid: errors.length === 0, errors };
}

export function groupRecordsByPatient(records = []) {
  return records.reduce((acc, record) => {
    if (!acc[record.patientId]) acc[record.patientId] = [];
    acc[record.patientId].push(record);
    return acc;
  }, {});
}

export function latestVital(records = [], patientId) {
  return records.filter(r => r.patientId === patientId)
    .sort((a, b) => new Date(b.recordedAt) - new Date(a.recordedAt))[0] || null;
}

export function trend(records = [], patientId, field) {
  return records.filter(r => r.patientId === patientId)
    .sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt))
    .map(r => ({ recordedAt: r.recordedAt, value: Number(r[field] || 0) }));
}
