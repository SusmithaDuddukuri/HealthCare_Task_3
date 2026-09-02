const K = { PT: 'vita_patients_v5', AP: 'vita_appts_v5', NT: 'vita_notes_v5' };
function safe(r, fb) { try { return r ? JSON.parse(r) : fb; } catch { return fb; } }
export const loadPatients = () => safe(localStorage.getItem(K.PT), null);
export const savePatients = (v) => { try { localStorage.setItem(K.PT, JSON.stringify(v)); } catch {} };
export const loadAppts = () => safe(localStorage.getItem(K.AP), null);
export const saveAppts = (v) => { try { localStorage.setItem(K.AP, JSON.stringify(v)); } catch {} };
export const loadNotes = () => safe(localStorage.getItem(K.NT), null);
export const saveNotes = (v) => { try { localStorage.setItem(K.NT, JSON.stringify(v)); } catch {} };
