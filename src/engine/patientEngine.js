/** Robust patient search: name, MRN, email, and phone (with or without punctuation). */
function normalize(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function phoneDigits(value) {
  return String(value ?? '').replace(/\D/g, '');
}

export function filterPatients(patients, query) {
  const q = normalize(query);
  if (!q) return Array.isArray(patients) ? patients : [];

  const qDigits = phoneDigits(q);
  return (Array.isArray(patients) ? patients : []).filter((p) => {
    const fields = [
      p.firstName, p.lastName, `${p.firstName ?? ''} ${p.lastName ?? ''}`,
      p.mrn, p.email, p.phone
    ].map(normalize);
    if (fields.some((field) => field.includes(q))) return true;
    return qDigits.length >= 3 && phoneDigits(p.phone).includes(qDigits);
  });
}
