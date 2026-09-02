import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SEED_PATIENTS, SEED_PROVIDERS, SEED_APPOINTMENTS, SEED_NOTES, DEPARTMENTS, PRIORITIES } from './data/seed';
import { loadPatients, savePatients, loadAppts, saveAppts, loadNotes, saveNotes } from './utils/storage';
import { formatDate, uid, ageFromDob } from './utils/formatters';
import { filterPatients } from './engine/patientEngine';
import { advanceAppointment } from './engine/schedulingEngine';

const USERS = [
  { id:'admin', role:'Administrator', email:'admin@vitacare.com', password:'admin123', initials:'AD' },
  { id:'doctor', role:'Doctor', email:'doctor@vitacare.com', password:'doctor123', initials:'DR' },
  { id:'reception', role:'Receptionist', email:'reception@vitacare.com', password:'reception123', initials:'RE' },
  { id:'nurse', role:'Nurse', email:'nurse@vitacare.com', password:'nurse123', initials:'NU' },
  { id:'patient', role:'Patient', email:'patient@vitacare.com', password:'patient123', initials:'PA' }
];

const NAV = [
  ['dashboard','Dashboard','home'], ['patients','Patients','patients'], ['appointments','Appointments','calendar'], ['providers','Care team','team'],
  ['departments','Departments','building'], ['prescriptions','Prescriptions','pill'], ['laboratory','Laboratory','lab'], ['billing','Billing','card'],
  ['messages','Messages','message'], ['alerts','Alerts','bell'], ['reports','Reports','chart'], ['profile','My profile','user']
];
const ALL_VIEWS = [...NAV.map(x=>x[0]), 'profile'];
const ROLE_VIEWS = {
  Administrator: ALL_VIEWS,
  Doctor: ALL_VIEWS,
  Receptionist: ALL_VIEWS,
  Nurse: ALL_VIEWS,
  Patient: ALL_VIEWS
};

const ICONS={
 home:<><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5M9 21v-6h6v6"/></>,
 patients:<><circle cx="9" cy="8" r="3"/><path d="M3.5 20c.5-3.2 2.3-5 5.5-5s5 1.8 5.5 5M16 11a3 3 0 1 0 0-6M15.5 15c2.8.2 4.4 1.8 5 5"/></>,
 calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M14 14h3M7 18h3"/></>,
 team:<><circle cx="9" cy="8" r="3"/><path d="M3.5 20c.5-3.2 2.3-5 5.5-5s5 1.8 5.5 5M17 11v6M14 14h6"/></>,
 building:<><path d="M4 21V5l8-2 8 2v16M8 8h2M14 8h2M8 12h2M14 12h2M8 16h2M14 16h2M10 21v-4h4v4"/></>,
 pill:<><path d="m8 3 13 13-5 5L3 8a3.5 3.5 0 0 1 5-5Z"/><path d="M6 10l4-4"/></>,
 lab:<><path d="M9 3v6l-5 9a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 18l-5-9V3M7 14h10M7 3h8"/></>,
 card:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></>,
 message:<><path d="M4 5h16v11H8l-4 4V5Z"/><path d="M8 9h8M8 12h5"/></>,
 chart:<><path d="M4 19V5M4 19h17"/><path d="m7 15 3-4 3 2 5-7"/></>,
 bell:<><path d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9M10 21h4"/></>,
 user:<><circle cx="12" cy="8" r="3"/><path d="M5 21c.7-4.1 3-6 7-6s6.3 1.9 7 6"/></>,
 logout:<><path d="M10 17l5-5-5-5M15 12H3M13 4h6v16h-6"/></>,
 close:<><path d="m6 6 12 12M18 6 6 18"/></>
};
function Icon({name,size=18}){return <svg className="ui-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]||ICONS.home}</svg>}

const STATUS_STYLE={Scheduled:'status-blue','Checked-In':'status-amber','In Progress':'status-violet',Completed:'status-green',Cancelled:'status-gray','No-Show':'status-red'};

const DEFAULT_LABS = [
  {id:'lab_01',type:'Lab',patientId:'pt_01',test:'Fasting glucose',result:'108 mg/dL',status:'Pending review',at:'2026-09-02T07:30:00.000Z'},
  {id:'lab_02',type:'Lab',patientId:'pt_02',test:'Lipid profile',result:'LDL 118 mg/dL',status:'Reviewed',at:'2026-09-01T09:10:00.000Z'}
];
const DEFAULT_MESSAGES = [
  {id:'msg_01',from:'Nurse',fromId:'nurse',recipientIds:['admin','doctor'],recipientNames:['Administrator','Doctor'],text:'Please review the latest fasting glucose result for Ananya Rao.',at:'2026-09-02T07:45:00.000Z',readBy:[]},
  {id:'msg_02',from:'Receptionist',fromId:'reception',recipientIds:['doctor'],recipientNames:['Doctor'],text:'Mr. Ravi Kumar confirmed his afternoon appointment.',at:'2026-09-02T08:20:00.000Z',readBy:[]}
];
const DEFAULT_PRESCRIPTIONS = [
  {id:'rx_01',type:'Prescription',patientId:'pt_01',medicine:'Metformin',dose:'500 mg twice daily',status:'Active',at:'2026-09-01T08:30:00.000Z'},
  {id:'rx_02',type:'Prescription',patientId:'pt_02',medicine:'Atorvastatin',dose:'10 mg once nightly',status:'Active',at:'2026-09-01T09:15:00.000Z'}
];
function normalizeLabRecords(value){
  const source=Array.isArray(value)?value:[];
  const clean=source.filter(r=>r&&r.type==='Lab').map(r=>({
    id:String(r.id||uid('lab')), type:'Lab', patientId:String(r.patientId||''),
    test:String(r.test||'Laboratory test'), result:String(r.result||'Result pending'),
    status:r.status==='Reviewed'?'Reviewed':'Pending review', at:r.at||new Date().toISOString()
  }));
  return clean.length?clean:DEFAULT_LABS.map(r=>({...r}));
}
function normalizeClinicRecords(value){
  const source=Array.isArray(value)?value:[];
  const labs=source.filter(r=>r&&r.type==='Lab').map(r=>({
    id:String(r.id||uid('lab')), type:'Lab', patientId:String(r.patientId||''),
    test:String(r.test||'Laboratory test'), result:String(r.result||'Result pending'),
    status:r.status==='Reviewed'?'Reviewed':'Pending review', at:r.at||new Date().toISOString()
  }));
  const prescriptions=source.filter(r=>r&&r.type==='Prescription').map(r=>({
    id:String(r.id||uid('rx')), type:'Prescription', patientId:String(r.patientId||''),
    medicine:String(r.medicine||'Medication'), dose:String(r.dose||'Dose not specified'),
    status:String(r.status||'Active'), at:r.at||new Date().toISOString()
  }));
  return [
    ...(labs.length?labs:DEFAULT_LABS.map(r=>({...r}))),
    ...(prescriptions.length?prescriptions:DEFAULT_PRESCRIPTIONS.map(r=>({...r})))
  ];
}
function normalizeMessages(value){
  const source=Array.isArray(value)?value:[];
  const clean=source.filter(Boolean).map((m)=>{
    const recipientIds=Array.isArray(m.recipientIds)?m.recipientIds.map(String).filter(Boolean):[];
    const recipientNames=Array.isArray(m.recipientNames)?m.recipientNames.map(String).filter(Boolean):[];
    const legacyRecipientIds=recipientIds.length?recipientIds:['admin'];
    const legacyRecipientNames=recipientNames.length?recipientNames:['Administrator'];
    return {
      id:String(m.id||uid('msg')),
      from:String(m.from||'Clinic staff'),
      fromId:String(m.fromId||''),
      recipientIds:legacyRecipientIds,
      recipientNames:legacyRecipientNames,
      text:String(m.text||m.message||'No message content.'),
      at:m.at||new Date().toISOString(),
      readBy:Array.isArray(m.readBy)?m.readBy.map(String):[]
    };
  }).filter(m=>m.text.trim());
  return clean.length?clean:DEFAULT_MESSAGES.map(m=>({...m,readBy:[...(m.readBy||[])]}));
}

class AppErrorBoundary extends React.Component {
  constructor(props){ super(props); this.state={failed:false}; }
  static getDerivedStateFromError(){ return {failed:true}; }
  render(){
    if(this.state.failed) return <div className="error-page"><div className="error-card"><div className="brand-mark">VC</div><h1>VitaCare Clinic</h1><p>We could not load this workspace. Your clinic records are safe.</p><button className="btn btn-primary" onClick={()=>{localStorage.removeItem('vita_messages');localStorage.removeItem('vita_records');window.location.hash='#/dashboard';window.location.reload();}}>Reload workspace</button></div></div>;
    return this.props.children;
  }
}

function Login({onLogin}){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState('');
  const submit=e=>{e.preventDefault(); const u=USERS.find(x=>x.email.toLowerCase()===email.trim().toLowerCase()&&x.password===password); if(!u){setError('Email or password is incorrect.');return;} setError(''); onLogin(u);};
  const chooseAccount=u=>{setEmail(u.email);setPassword(u.password);};
  return <div className="login-shell"><div className="login-card">
    <div className="brand-mark">VC</div><div className="brand-name">VitaCare Clinic</div>
    <p className="login-kicker">CLINIC MANAGEMENT PORTAL</p><h1>Sign in to continue</h1><p className="muted">Use your clinic account to access the workspace.</p>
    <form onSubmit={submit} className="form-stack"><label>Email<input className="field" type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="name@vitacare.com"/></label>
      <label>Password<input className="field" type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Enter password"/></label>
      {error&&<div className="error-box">{error}</div>}<button className="btn btn-primary wide">Sign in</button></form>
    <div className="account-box"><strong>Clinic access</strong><div className="account-grid">{USERS.map(u=><button key={u.id} className="account-user" onClick={()=>chooseAccount(u)} type="button"><span>{u.initials}</span><div><b>{u.role}</b><small>{u.email}</small></div></button>)}</div></div>
  </div></div>
}
function Modal({open,title,onClose,children,wide=false}){if(!open)return null;return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className={'modal '+(wide?'modal-wide':'')}><div className="modal-head"><h2>{title}</h2><button className="icon-close" onClick={onClose} aria-label="Close">×</button></div><div className="modal-body">{children}</div></div></div>}
function Toast({items,onClose}){return <div className="toast-stack">{items.map(x=><div className="toast" key={x.id}><div><b>{x.title}</b><p>{x.message}</p></div><button onClick={()=>onClose(x.id)}>×</button></div>)}</div>}
function Stat({label,value,detail,onClick}){return <button className="stat-card" onClick={onClick} type="button"><span>{label}</span><strong>{value}</strong><small>{detail}</small></button>}

export default function App(){
  const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('vita_session')||'null')}catch{return null}});
  if(!user)return <Login onLogin={u=>{localStorage.setItem('vita_session',JSON.stringify(u));setUser(u)}}/>;
  return <AppErrorBoundary><ClinicApp user={user} logout={()=>{localStorage.removeItem('vita_session');setUser(null)}}/></AppErrorBoundary>;
}

function ClinicApp({user,logout}){
 const allowed=ROLE_VIEWS[user.role]||ALL_VIEWS; const routeFromHash=()=>{const raw=window.location.hash.replace(/^#\/?/,'');return ALL_VIEWS.includes(raw)?raw:'dashboard'}; const [view,setView]=useState(routeFromHash); const [sidebar,setSidebar]=useState(true); const [query,setQuery]=useState(''); const [toasts,setToasts]=useState([]);
 const safeJson=(key,fallback)=>{try{const raw=localStorage.getItem(key);if(!raw)return fallback;const parsed=JSON.parse(raw);return Array.isArray(parsed)?parsed:fallback}catch{return fallback}};
 const [patients,setPatients]=useState(()=>loadPatients()||SEED_PATIENTS);
 const [appointments,setAppointments]=useState(()=>{const stored=loadAppts()||SEED_APPOINTMENTS; const hasNoShow=stored.some(a=>a.status==='No-Show'); return hasNoShow?stored:[...stored,{id:'ap_09',patientId:'pt_05',providerId:'dr_02',department:'Cardiology',date:'2026-08-27',time:'16:00',reason:'Follow-up consultation',priority:'Routine',status:'No-Show'}]});
 const [notes,setNotes]=useState(()=>loadNotes()||SEED_NOTES);
 const providers=SEED_PROVIDERS; const [selectedPatient,setSelectedPatient]=useState(null); const [patientModal,setPatientModal]=useState(null); const [apptModal,setApptModal]=useState(null); const [noteModal,setNoteModal]=useState(false); const [statusFilter,setStatusFilter]=useState('All');
 const [pForm,setPForm]=useState({firstName:'',lastName:'',dob:'1990-01-15',sex:'F',phone:'',email:'',status:'Active'}); const [aForm,setAForm]=useState({patientId:'',providerId:'',department:'General Practice',date:new Date().toISOString().slice(0,10),time:'09:00',reason:'',priority:'Routine'}); const [noteBody,setNoteBody]=useState(''); const [labReview,setLabReview]=useState(null);
 const [records,setRecords]=useState(()=>normalizeClinicRecords(safeJson('vita_records',[...DEFAULT_LABS,...DEFAULT_PRESCRIPTIONS]))); const [messages,setMessages]=useState(()=>normalizeMessages(safeJson('vita_messages',DEFAULT_MESSAGES)));
 const unreadMessagesCount=useMemo(()=>normalizeMessages(messages).filter(m=>m.recipientIds.includes(user.id)&&!m.readBy.includes(user.id)).length,[messages,user.id]);
 useEffect(()=>savePatients(patients),[patients]); useEffect(()=>saveAppts(appointments),[appointments]); useEffect(()=>saveNotes(notes),[notes]); useEffect(()=>localStorage.setItem('vita_records',JSON.stringify(records)),[records]); useEffect(()=>localStorage.setItem('vita_messages',JSON.stringify(messages)),[messages]);
 const toast=useCallback((title,message)=>{const id=Date.now()+Math.random();setToasts(p=>[...p.slice(-3),{id,title,message}]);setTimeout(()=>setToasts(p=>p.filter(x=>x.id!==id)),3000)},[]);
 const patientMap=useMemo(()=>Object.fromEntries(patients.map(p=>[p.id,p])),[patients]); const providerMap=useMemo(()=>Object.fromEntries(providers.map(p=>[p.id,p])),[providers]);
 const filteredPatients=useMemo(()=>filterPatients(patients,query),[patients,query]);
 const filteredAppts=useMemo(()=>{let a=appointments;if(statusFilter!=='All')a=a.filter(x=>x.status===statusFilter);if(query.trim()){const q=query.toLowerCase();a=a.filter(x=>{const p=patientMap[x.patientId];return `${p?.firstName||''} ${p?.lastName||''} ${p?.mrn||''} ${p?.phone||''} ${x.reason||''} ${x.department||''}`.toLowerCase().includes(q)})}return [...a].sort((x,y)=>`${x.date}${x.time}`.localeCompare(`${y.date}${y.time}`))},[appointments,statusFilter,query,patientMap]);
 const active=patients.filter(p=>p.status==='Active').length, open=appointments.filter(a=>!['Completed','Cancelled','No-Show'].includes(a.status)).length, completed=appointments.filter(a=>a.status==='Completed').length;
 const go=id=>{const target=ALL_VIEWS.includes(id)?id:'dashboard';setView(target);setQuery('');if(window.location.hash!==`#/${target}`)window.history.pushState({view:target},'',`#/${target}`);window.scrollTo({top:0,behavior:'instant'});};
 useEffect(()=>{const onPop=()=>setView(routeFromHash());window.addEventListener('popstate',onPop);window.addEventListener('hashchange',onPop);if(!window.location.hash)window.history.replaceState({view:'dashboard'},'', '#/dashboard');return()=>{window.removeEventListener('popstate',onPop);window.removeEventListener('hashchange',onPop)}},[]);
 const openPatient=id=>{const p=patientMap[id];if(!p)return;go('patients');setSelectedPatient(p);};
 const openDepartment=d=>{go('appointments');setStatusFilter('All');setQuery(d)};
 const openAppointmentStatus=s=>{go('appointments');setQuery('');setStatusFilter(s)};
 const reviewLab=r=>setLabReview(r);
 const openPatientVisits=id=>{const p=patientMap[id];go('appointments');setStatusFilter('All');setQuery(p?`${p.firstName} ${p.lastName}`:'')};
 const openNewPatient=()=>{setPForm({firstName:'',lastName:'',dob:'1990-01-15',sex:'F',phone:'',email:'',status:'Active'});setPatientModal('new')};
 const editPatient=p=>{setPForm({firstName:p.firstName,lastName:p.lastName,dob:p.dob,sex:p.sex,phone:p.phone||'',email:p.email||'',status:p.status});setPatientModal(p)};
 const savePatient=e=>{e.preventDefault();if(!pForm.firstName.trim()||!pForm.lastName.trim())return toast('Missing information','First and last name are required.');if(patientModal==='new'){const row={id:uid('pt'),...pForm,mrn:`MRN${Math.floor(100000+Math.random()*900000)}`};setPatients(p=>[row,...p]);toast('Patient added',`${row.firstName} ${row.lastName} was added.`)}else{setPatients(p=>p.map(x=>x.id===patientModal.id?{...x,...pForm}:x));toast('Patient updated','The patient record was saved.')}setPatientModal(null)};
 const removePatient=id=>{if(!confirm('Delete this patient record?'))return;setPatients(p=>p.filter(x=>x.id!==id));setAppointments(a=>a.filter(x=>x.patientId!==id));setSelectedPatient(null);toast('Record removed','Patient and linked appointments were removed.')};
 const openNewAppt=patientId=>{setAForm({patientId:patientId||patients[0]?.id||'',providerId:providers[0]?.id||'',department:'General Practice',date:new Date().toISOString().slice(0,10),time:'09:00',reason:'',priority:'Routine'});setApptModal('new')};
 const editAppt=a=>{setAForm({patientId:a.patientId,providerId:a.providerId,department:a.department,date:a.date,time:a.time,reason:a.reason||'',priority:a.priority||'Routine'});setApptModal(a)};
 const saveAppt=e=>{e.preventDefault();if(!aForm.patientId||!aForm.date)return toast('Missing information','Select a patient and date.');const clash=appointments.some(a=>a.id!==apptModal?.id&&a.providerId===aForm.providerId&&a.date===aForm.date&&a.time===aForm.time&&a.status!=='Cancelled');if(clash)return toast('Time unavailable','That provider already has an appointment at this time.');if(apptModal==='new'){setAppointments(a=>[{id:uid('ap'),...aForm,status:'Scheduled'},...a]);toast('Appointment booked','The visit has been added to the schedule.')}else{setAppointments(a=>a.map(x=>x.id===apptModal.id?{...x,...aForm}:x));toast('Appointment updated','The schedule was saved.')}setApptModal(null)};
 const advance=a=>{if(['Completed','Cancelled','No-Show'].includes(a.status))return toast('Visit closed','This appointment is already closed.');const n=advanceAppointment(a);setAppointments(p=>p.map(x=>x.id===a.id?n:x));toast('Visit updated',`${a.status} → ${n.status}`)};
 const setAppointmentStatus=(a,status)=>{setAppointments(p=>p.map(x=>x.id===a.id?{...x,status}:x));toast('Appointment updated',`${status} status saved.`)};
 const cancel=id=>{setAppointments(p=>p.map(a=>a.id===id?{...a,status:'Cancelled'}:a));toast('Appointment cancelled','The slot is now available.')};
 const saveNote=e=>{e.preventDefault();if(!selectedPatient||!noteBody.trim())return toast('Missing note','Enter a note before saving.');setNotes(n=>[{id:uid('note'),patientId:selectedPatient.id,author:user.role,at:new Date().toISOString(),body:noteBody.trim()},...n]);setNoteBody('');setNoteModal(false);toast('Chart updated','Clinical note saved.')};
 const sendMessage=e=>{
   e.preventDefault();
   const f=new FormData(e.currentTarget);
   const text=String(f.get('message')||'').trim();
   const mode=String(f.get('recipientMode')||'single');
   const selected=mode==='multiple' ? f.getAll('recipients') : [String(f.get('recipient')||'')];
   const recipientIds=[...new Set(selected.map(String).filter(id=>id && id!==user.id && USERS.some(u=>u.id===id)))];
   if(!recipientIds.length)return toast('Choose a recipient','Select one person or several people before sending.');
   if(!text)return toast('Missing message','Enter a message before sending.');
   const recipientNames=recipientIds.map(id=>USERS.find(u=>u.id===id)?.role||'Clinic staff');
   const message={id:uid('msg'),from:String(user.role||'Clinic staff'),fromId:user.id,recipientIds,recipientNames,text,at:new Date().toISOString(),readBy:[]};
   setMessages(m=>[message,...normalizeMessages(m)]);
   e.currentTarget.reset();
   toast('Message sent',`Sent to ${recipientNames.length===1?recipientNames[0]:`${recipientNames.length} people`}.`);
 };
 const headerTitle=NAV.find(x=>x[0]===view)?.[1]||'Dashboard';
 return <div className="app-shell">
  <aside className={'sidebar '+(sidebar?'':'collapsed')}><button type="button" className="side-brand" onClick={()=>go('dashboard')} aria-label="Open dashboard"><div className="brand-mark small">VC</div>{sidebar&&<div><b>VitaCare</b><small>Clinic</small></div>}</button><nav>{NAV.map(([id,label,icon])=>allowed.includes(id)&&<button type="button" key={id} className={'side-link '+(view===id?'active':'')} onClick={()=>go(id)} title={label} aria-current={view===id?'page':undefined}><span className="nav-icon"><Icon name={icon} size={17}/>{id==='alerts'&&unreadMessagesCount>0&&<b className="nav-badge">{unreadMessagesCount>99?'99+':unreadMessagesCount}</b>}</span>{sidebar&&<span>{label}</span>}{sidebar&&id==='alerts'&&unreadMessagesCount>0&&<b className="side-badge">{unreadMessagesCount>99?'99+':unreadMessagesCount}</b>}</button>)}</nav><div className="side-bottom">{sidebar&&<div className="privacy-note">Clinic workspace<br/>Data stays in this browser</div>}<button type="button" className="side-link" onClick={logout}><span className="nav-icon"><Icon name="logout" size={17}/></span>{sidebar&&<span>Sign out</span>}</button></div></aside>
  <section className="main-shell"><header className="topbar"><button type="button" className="menu-btn" onClick={()=>setSidebar(x=>!x)} aria-label={sidebar?'Collapse navigation':'Open navigation'}>{sidebar?'Collapse':'Menu'}</button><div className="crumb"><b>{headerTitle}</b><span>VitaCare Clinic</span></div><div className="top-actions"><div className="global-search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={view==='appointments'?'Search appointments':'Search this section'}/></div><button type="button" className="alert-btn" onClick={()=>go('alerts')}><span className="alert-label"><Icon name="bell" size={15}/> Alerts</span>{unreadMessagesCount>0&&<b className="top-badge">{unreadMessagesCount>99?'99+':unreadMessagesCount}</b>}</button><button type="button" className="profile-btn" onClick={()=>go('profile')}><span><Icon name="user" size={14}/></span><b>{user.role}</b></button></div></header>
  <main className="content">
   {view==='dashboard'&&<Dashboard user={user} active={active} open={open} completed={completed} appointments={appointments} patientMap={patientMap} go={go} openNewPatient={openNewPatient} openNewAppt={openNewAppt} advance={advance} toast={toast} openAppointmentStatus={openAppointmentStatus}/>} 
   {view==='patients'&&<Patients patients={filteredPatients} selected={selectedPatient} setSelected={setSelectedPatient} query={query} setQuery={setQuery} openNew={openNewPatient} edit={editPatient} remove={removePatient} openAppt={openNewAppt} note={()=>setNoteModal(true)} toast={toast}/>} 
   {view==='appointments'&&<Appointments list={filteredAppts} status={statusFilter} setStatus={setStatusFilter} openNew={openNewAppt} edit={editAppt} advance={advance} setAppointmentStatus={setAppointmentStatus} cancel={cancel} patientMap={patientMap} providerMap={providerMap} toast={toast}/>} 
   {view==='providers'&&<Providers providers={providers} book={p=>{go('appointments');setAForm(f=>({...f,providerId:p.id,department:p.department,patientId:patients[0]?.id||''}));setApptModal('new')}}/>}
   {view==='departments'&&<Departments appointments={appointments} go={go} openDepartment={openDepartment}/>} 
   {view==='prescriptions'&&<Prescriptions patients={patients} records={records} setRecords={setRecords} toast={toast}/>} 
   {view==='laboratory'&&<Laboratory patients={patients} records={records} setRecords={setRecords} toast={toast} review={reviewLab} go={go}/>}  
   {view==='billing'&&<Billing patients={patients} appointments={appointments} toast={toast} go={go} openPatient={openPatient} openPatientVisits={openPatientVisits}/>} 
   {view==='messages'&&<Messages messages={messages} send={sendMessage} go={go} user={user} setMessages={setMessages}/>}
   {view==='alerts'&&<Alerts records={records} messages={messages} go={go} review={reviewLab} user={user}/>} 
   {view==='reports'&&<Reports patients={patients} appointments={appointments} providers={providers} toast={toast} go={go}/>}
   {view==='profile'&&<Profile user={user} logout={logout} toast={toast}/>}
   {!ALL_VIEWS.includes(view)&&<Dashboard user={user} active={active} open={open} completed={completed} appointments={appointments} patientMap={patientMap} go={go} openNewPatient={openNewPatient} openNewAppt={openNewAppt} advance={advance} toast={toast} openAppointmentStatus={openAppointmentStatus}/>}
  </main></section>
  <Modal open={!!patientModal} title={patientModal==='new'?'Register patient':'Edit patient'} onClose={()=>setPatientModal(null)}><form onSubmit={savePatient} className="form-stack"><div className="two-col"><label>First name<input className="field" value={pForm.firstName} onChange={e=>setPForm(f=>({...f,firstName:e.target.value}))} required/></label><label>Last name<input className="field" value={pForm.lastName} onChange={e=>setPForm(f=>({...f,lastName:e.target.value}))} required/></label></div><div className="two-col"><label>Date of birth<input type="date" className="field" value={pForm.dob} onChange={e=>setPForm(f=>({...f,dob:e.target.value}))}/></label><label>Sex<select className="field" value={pForm.sex} onChange={e=>setPForm(f=>({...f,sex:e.target.value}))}><option>F</option><option>M</option><option>X</option></select></label></div><label>Phone<input className="field" value={pForm.phone} onChange={e=>setPForm(f=>({...f,phone:e.target.value}))}/></label><label>Email<input type="email" className="field" value={pForm.email} onChange={e=>setPForm(f=>({...f,email:e.target.value}))}/></label><label>Status<select className="field" value={pForm.status} onChange={e=>setPForm(f=>({...f,status:e.target.value}))}><option>Active</option><option>Inactive</option></select></label><div className="modal-actions"><button type="button" className="btn btn-secondary" onClick={()=>setPatientModal(null)}>Cancel</button><button className="btn btn-primary">Save patient</button></div></form></Modal>
  <Modal open={!!apptModal} title={apptModal==='new'?'Book appointment':'Edit appointment'} onClose={()=>setApptModal(null)}><form onSubmit={saveAppt} className="form-stack"><label>Patient<select className="field" value={aForm.patientId} onChange={e=>setAForm(f=>({...f,patientId:e.target.value}))} required>{patients.map(p=><option key={p.id} value={p.id}>{p.firstName} {p.lastName} — {p.mrn}</option>)}</select></label><label>Provider<select className="field" value={aForm.providerId} onChange={e=>{const p=providers.find(x=>x.id===e.target.value);setAForm(f=>({...f,providerId:e.target.value,department:p?.department||f.department}))}}>{providers.map(p=><option key={p.id} value={p.id}>{p.name} — {p.specialty}</option>)}</select></label><label>Department<select className="field" value={aForm.department} onChange={e=>setAForm(f=>({...f,department:e.target.value}))}>{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}</select></label><div className="two-col"><label>Date<input type="date" className="field" value={aForm.date} onChange={e=>setAForm(f=>({...f,date:e.target.value}))} required/></label><label>Time<input type="time" className="field" value={aForm.time} onChange={e=>setAForm(f=>({...f,time:e.target.value}))}/></label></div><label>Reason<input className="field" value={aForm.reason} onChange={e=>setAForm(f=>({...f,reason:e.target.value}))} placeholder="Consultation, follow-up, review..."/></label><label>Priority<select className="field" value={aForm.priority} onChange={e=>setAForm(f=>({...f,priority:e.target.value}))}>{PRIORITIES.map(p=><option key={p}>{p}</option>)}</select></label><div className="modal-actions"><button type="button" className="btn btn-secondary" onClick={()=>setApptModal(null)}>Cancel</button><button className="btn btn-primary">Save appointment</button></div></form></Modal>
  <Modal open={noteModal} title="Add clinical note" onClose={()=>setNoteModal(false)}><form onSubmit={saveNote} className="form-stack"><label>Patient<textarea className="field" value={selectedPatient?`${selectedPatient.firstName} ${selectedPatient.lastName}`:''} readOnly/></label><label>Note<textarea className="field textarea" value={noteBody} onChange={e=>setNoteBody(e.target.value)} placeholder="Write a concise clinical note..." required/></label><div className="modal-actions"><button type="button" className="btn btn-secondary" onClick={()=>setNoteModal(false)}>Cancel</button><button className="btn btn-primary">Save note</button></div></form></Modal>
  <Modal open={!!labReview} title="Review laboratory result" onClose={()=>setLabReview(null)}><div className="review-panel">{labReview&&<><div className="info-grid"><div><small>Test</small><b>{labReview.test}</b></div><div><small>Status</small><b>{labReview.status||'Pending review'}</b></div><div><small>Result</small><b>{labReview.result}</b></div><div><small>Recorded</small><b>{new Date(labReview.at).toLocaleString()}</b></div></div><div className="modal-actions"><button type="button" className="btn btn-secondary" onClick={()=>setLabReview(null)}>Close</button><button type="button" className="btn btn-primary" onClick={()=>{setRecords(r=>r.map(x=>x.id===labReview.id?{...x,status:'Reviewed'}:x));setLabReview({...labReview,status:'Reviewed'});toast('Result reviewed','The laboratory result was marked as reviewed.')}}>Mark as reviewed</button></div></>}</div></Modal>
  <Toast items={toasts} onClose={id=>setToasts(p=>p.filter(x=>x.id!==id))}/>
 </div>
}

function PageHead({title,sub,action,children}){return <div className="page-head"><div><p className="eyebrow">VITACARE CLINIC</p><h1>{title}</h1><p className="muted">{sub}</p></div><div className="page-actions">{children}{action}</div></div>}
function Dashboard({user,active,open,completed,appointments,patientMap,go,openNewPatient,openNewAppt,advance,toast,openAppointmentStatus}){const upcoming=appointments.filter(a=>!['Completed','Cancelled','No-Show'].includes(a.status)).slice(0,6);return <div className="page"><PageHead title={`Good day, ${user.role}`} sub="A practical overview of today's clinic work." action={<button type="button" className="btn btn-primary" onClick={openNewAppt}>Book appointment</button>}/><div className="stats"><Stat label="Active patients" value={active} detail="Current patient records" onClick={()=>go('patients')}/><Stat label="Open visits" value={open} detail="Not yet completed" onClick={()=>go('appointments')}/><Stat label="Completed visits" value={completed} detail="All-time visits" onClick={()=>go('appointments')}/><Stat label="Care team" value={SEED_PROVIDERS.length} detail="Available providers" onClick={()=>go('providers')}/></div><div className="dashboard-grid"><section className="card"><div className="card-head"><div><h2>Today's schedule</h2><p>Upcoming appointments in the clinic</p></div><button type="button" className="link-btn" onClick={()=>go('appointments')}>View all</button></div>{upcoming.length?<div className="schedule-list">{upcoming.map(a=>{const p=patientMap[a.patientId];return <div className="schedule-row" key={a.id}><div className="time">{a.time}<small>{a.date}</small></div><div className="person"><b>{p?`${p.firstName} ${p.lastName}`:'Unknown patient'}</b><small>{a.department} · {a.reason||'Consultation'}</small></div><span className={'status '+(STATUS_STYLE[a.status]||'')}>{a.status}</span><button className="btn btn-small btn-secondary" onClick={()=>advance(a)}>Update</button></div>})}</div>:<Empty text="No open appointments."/>}</section><section className="card"><div className="card-head"><div><h2>Quick actions</h2><p>Common front-desk and care tasks</p></div></div><div className="quick-grid"><button onClick={openNewPatient}>Register patient</button><button onClick={openNewAppt}>Book visit</button><button onClick={()=>go('laboratory')}>Review lab results</button><button onClick={()=>go('messages')}>Open messages</button><button onClick={()=>openAppointmentStatus('Checked-In')}>Checked-in visits</button><button onClick={()=>openAppointmentStatus('No-Show')}>No-show visits</button><button onClick={()=>go('billing')}>Check billing</button><button onClick={()=>go('reports')}>Clinic reports</button></div><div className="notice"><b>Workflow tip</b><p>Use appointment status to move a visit from scheduled to checked-in, in progress, and completed.</p></div></section></div></div>}
function Patients({patients,selected,setSelected,query,setQuery,openNew,edit,remove,openAppt,note,toast}){return <div className="page"><PageHead title="Patients" sub={`${patients.length} records in the local clinic register.`} action={<button type="button" className="btn btn-primary" onClick={openNew}>Register patient</button>}/><div className="card toolbar"><input className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, MRN, phone or email"/>{query&&<button className="btn btn-secondary" onClick={()=>setQuery('')}>Clear</button>}</div><div className="split-layout"><section className="card table-card"><table><thead><tr><th>Patient</th><th>MRN</th><th>Age</th><th>Phone</th><th>Status</th><th>Actions</th></tr></thead><tbody>{patients.map(p=><tr key={p.id} className={selected?.id===p.id?'selected-row':''}><td><button className="table-person" onClick={()=>setSelected(p)}><span className="avatar">{p.firstName?.[0]}{p.lastName?.[0]}</span><span><b>{p.firstName} {p.lastName}</b><small>{p.email||'No email'}</small></span></button></td><td>{p.mrn}</td><td>{ageFromDob(p.dob)}</td><td>{p.phone||'—'}</td><td><span className="status status-green">{p.status}</span></td><td><div className="row-actions"><button onClick={()=>setSelected(p)}>Open</button><button onClick={()=>edit(p)}>Edit</button><button onClick={()=>remove(p.id)}>Delete</button></div></td></tr>)}</tbody></table>{!patients.length&&<Empty text="No patients found."/>}</section>{selected?<PatientPanel patient={selected} openAppt={openAppt} edit={edit} remove={remove} note={note} close={()=>setSelected(null)} toast={toast}/>:<section className="card detail-empty"><b>Select a patient</b><span>Choose a record to view demographics and chart actions.</span></section>}</div></div>}
function PatientPanel({patient,openAppt,edit,remove,note,close,toast}){return <section className="card patient-panel"><div className="panel-top"><button type="button" className="link-btn" onClick={close}>← Patients</button><span className="status status-green">{patient.status}</span></div><div className="patient-hero"><span className="avatar large">{patient.firstName?.[0]}{patient.lastName?.[0]}</span><div><h2>{patient.firstName} {patient.lastName}</h2><p>{patient.mrn} · {ageFromDob(patient.dob)} years · {patient.sex}</p></div></div><div className="info-grid"><div><small>Phone</small><b>{patient.phone||'Not provided'}</b></div><div><small>Email</small><b>{patient.email||'Not provided'}</b></div><div><small>Date of birth</small><b>{formatDate(patient.dob)}</b></div><div><small>Record status</small><b>{patient.status}</b></div></div><div className="panel-actions"><button className="btn btn-primary" onClick={()=>openAppt(patient.id)}>Book appointment</button><button className="btn btn-secondary" onClick={note}>Add note</button><button className="btn btn-secondary" onClick={()=>edit(patient)}>Edit</button><button className="btn btn-danger" onClick={()=>remove(patient.id)}>Delete</button></div><div className="notice"><b>Patient safety</b><p>Confirm identity and contact details before updating clinical information.</p></div></section>}
function Appointments({list,status,setStatus,openNew,edit,advance,setAppointmentStatus,cancel,patientMap,providerMap,toast}){
 const filters=['All','Scheduled','Checked-In','In Progress','Completed','Cancelled','No-Show'];
 const actionFor=a=>{if(a.status==='Scheduled')return <button type="button" onClick={()=>setAppointmentStatus(a,'Checked-In')}>Check in</button>;if(a.status==='Checked-In')return <button type="button" onClick={()=>setAppointmentStatus(a,'In Progress')}>Start visit</button>;if(a.status==='In Progress')return <button type="button" onClick={()=>setAppointmentStatus(a,'Completed')}>Complete</button>;return null};
 return <div className="page"><PageHead title="Appointments" sub="Schedule, check in and complete clinic visits." action={<button type="button" className="btn btn-primary" onClick={openNew}>Book appointment</button>}/>
 <div className="filter-bar">{filters.map(s=><button type="button" key={s} className={status===s?'filter active':'filter'} onClick={()=>setStatus(s)}>{s}</button>)}</div>
 <section className="card table-card"><table><thead><tr><th>Date / time</th><th>Patient</th><th>Provider</th><th>Department</th><th>Status</th><th>Actions</th></tr></thead><tbody>{list.map(a=><tr key={a.id}><td><b>{a.date}</b><small>{a.time} · {a.priority}</small></td><td>{patientMap[a.patientId]?`${patientMap[a.patientId].firstName} ${patientMap[a.patientId].lastName}`:'Unknown'}</td><td>{providerMap[a.providerId]?.name||'—'}</td><td>{a.department}</td><td><span className={'status '+(STATUS_STYLE[a.status]||'')}>{a.status}</span></td><td><div className="row-actions">{actionFor(a)}<button type="button" onClick={()=>edit(a)}>Edit</button>{!['Completed','Cancelled','No-Show'].includes(a.status)&&<button type="button" onClick={()=>cancel(a.id)}>Cancel</button>}{!['Completed','Cancelled','No-Show'].includes(a.status)&&<button type="button" onClick={()=>setAppointmentStatus(a,'No-Show')}>No-show</button>}</div></td></tr>)}</tbody></table>{!list.length&&<div className="empty-state"><b>No appointments in this view</b><span>{status==='No-Show'?'No missed visits are currently recorded.':`There are no ${status.toLowerCase()} appointments matching your search.`}</span><button type="button" className="btn btn-secondary" onClick={()=>setStatus('All')}>Show all appointments</button></div>}</section></div>}
function Providers({providers,book}){return <div className="page"><PageHead title="Care team" sub="Clinicians and contact details for appointment booking."/><div className="provider-grid">{providers.map(p=><section className="card provider-card" key={p.id}><div className="provider-head"><span className="avatar">{p.name.replace('Dr. ','').split(' ').map(x=>x[0]).slice(0,2).join('')}</span><div><h2>{p.name}</h2><p>{p.specialty}</p></div></div><dl><div><dt>Department</dt><dd>{p.department}</dd></div><div><dt>Phone</dt><dd>{p.phone}</dd></div></dl><button type="button" className="btn btn-secondary wide" onClick={()=>book(p)}>Book with provider</button></section>)}</div></div>}
function Departments({appointments,go,openDepartment}){return <div className="page"><PageHead title="Departments" sub="Clinic services and current workload."/><div className="service-grid">{DEPARTMENTS.map(d=><section className="card service-card" key={d}><div className="service-letter">{d.charAt(0)}</div><h2>{d}</h2><p>{appointments.filter(a=>a.department===d&&!['Cancelled','No-Show'].includes(a.status)).length} active visits</p><button type="button" className="btn btn-secondary wide" onClick={()=>openDepartment(d)}>View appointments</button></section>)}</div></div>}
function Prescriptions({patients,records,setRecords,toast}){
 const meds=records.filter(r=>r&&r.type==='Prescription');
 const patientMap=Object.fromEntries(patients.map(p=>[p.id,p]));
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);const medicine=String(f.get('medicine')||'').trim();const dose=String(f.get('dose')||'').trim();if(!medicine||!dose)return toast('Missing information','Enter both the medicine name and dose.');setRecords(r=>[{id:uid('rx'),type:'Prescription',patientId:f.get('patient'),medicine,dose,status:'Active',at:new Date().toISOString()},...r]);e.currentTarget.reset();toast('Prescription saved','The medication order was added to the patient chart.')};
 return <div className="page prescription-page">
  <PageHead title="Prescriptions" sub="Create and review medication orders for clinic patients."/>
  <div className="prescription-summary">
   <section className="card prescription-stat"><span>Active orders</span><strong>{meds.filter(r=>r.status==='Active').length}</strong><small>Medication orders currently active</small></section>
   <section className="card prescription-stat"><span>Patients</span><strong>{new Set(meds.map(r=>r.patientId)).size}</strong><small>Patients with recorded medication orders</small></section>
  </div>
  <div className="two-panel prescription-layout">
   <section className="card prescription-form-card"><div className="card-head"><div><h2>New prescription</h2><p>Record the medication, dose and patient clearly.</p></div></div><form className="form-stack" onSubmit={add}>
    <label>Patient<select className="field" name="patient" required>{patients.map(p=><option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>)}</select></label>
    <label>Medicine<input className="field" name="medicine" required placeholder="Enter medicine name"/></label>
    <label>Dose and instructions<input className="field" name="dose" required placeholder="Example: 500 mg twice daily"/></label>
    <button type="submit" className="btn btn-primary"><Icon name="pill" size={15}/> Save prescription</button>
   </form></section>
   <section className="card prescription-list-card"><div className="card-head"><div><h2>Recent prescriptions</h2><p>{meds.length} medication {meds.length===1?'order':'orders'} in the register.</p></div></div>
    {meds.length?<div className="prescription-list">{meds.slice(0,15).map(r=>{const patient=patientMap[r.patientId];return <article className="prescription-row" key={r.id}><div className="prescription-icon"><Icon name="pill" size={17}/></div><div className="prescription-copy"><div className="prescription-title"><b>{r.medicine}</b><span className="status status-green">{r.status||'Active'}</span></div><p>{r.dose}</p><small>{patient?`${patient.firstName} ${patient.lastName}`:'Patient record'} · {new Date(r.at).toLocaleDateString()}</small></div></article>})}</div>:<Empty text="No prescriptions have been recorded yet."/>}
   </section>
  </div>
 </div>
}
function Laboratory({patients,records,setRecords,toast,review,go}){
 const labs=records.filter(r=>r.type==='Lab');
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);setRecords(r=>[{id:uid('lab'),type:'Lab',patientId:f.get('patient'),test:f.get('test'),result:f.get('result'),status:'Pending review',at:new Date().toISOString()},...r]);e.currentTarget.reset();toast('Lab result saved','Result added to the laboratory register.')};
 return <div className="page"><PageHead title="Laboratory" sub="Diagnostic orders, results and clinical review." action={<button type="button" className="btn btn-primary" onClick={()=>document.getElementById('lab-entry')?.scrollIntoView({behavior:'smooth'})}>Add result</button>}/>
 <div className="lab-summary"><button type="button" className="card summary-link" onClick={()=>document.getElementById('lab-results')?.scrollIntoView({behavior:'smooth'})}><span>Results</span><strong>{labs.length}</strong><small>Recorded laboratory results</small></button><button type="button" className="card summary-link" onClick={()=>document.getElementById('lab-results')?.scrollIntoView({behavior:'smooth'})}><span>Awaiting review</span><strong>{labs.filter(r=>r.status!=='Reviewed').length}</strong><small>Results requiring review</small></button><button type="button" className="card summary-link" onClick={()=>go('messages')}><span>Clinical communication</span><strong>Messages</strong><small>Use Messages for follow-up</small></button></div>
 <div className="two-panel"><section className="card" id="lab-entry"><div className="card-head"><div><h2>Record laboratory result</h2><p>Enter the reported value or interpretation.</p></div></div><form className="form-stack" onSubmit={add}><label>Patient<select className="field" name="patient" required>{patients.map(p=><option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>)}</select></label><label>Test<input className="field" name="test" required placeholder="CBC, glucose, lipid profile..."/></label><label>Result<input className="field" name="result" required placeholder="Value / interpretation"/></label><button type="submit" className="btn btn-primary">Save result</button></form></section>
 <section className="card" id="lab-results"><div className="card-head"><div><h2>Laboratory results</h2><p>{labs.length} results in the clinic register.</p></div></div>{labs.length?<div className="record-list">{labs.slice(0,15).map(r=>{const p=patients.find(x=>x.id===r.patientId);return <div className="record-row" key={r.id}><div><b>{r.test}</b><small>{p?`${p.firstName} ${p.lastName}`:'Patient'} · {new Date(r.at).toLocaleDateString()}</small></div><span>{r.result}</span><div className="row-actions"><span className={'status '+(r.status==='Reviewed'?'status-green':'status-amber')}>{r.status||'Pending review'}</span><button type="button" onClick={()=>review(r)}>Review</button></div></div>})}</div>:<div className="empty-state"><b>No laboratory results</b><span>Record a result to begin the clinical review workflow.</span><button type="button" className="btn btn-secondary" onClick={()=>document.getElementById('lab-entry')?.scrollIntoView({behavior:'smooth'})}>Record first result</button></div>}</section></div></div>}

function RecordList({title,records,patients}){const pm=Object.fromEntries(patients.map(p=>[p.id,p]));return <section className="card"><div className="card-head"><div><h2>{title}</h2><p>{records.length} records</p></div></div>{records.length?<div className="record-list">{records.slice(0,10).map(r=><div className="record-row" key={r.id}><div><b>{r.type==='Lab'?r.test:r.medicine}</b><small>{pm[r.patientId]?`${pm[r.patientId].firstName} ${pm[r.patientId].lastName}`:'Patient'}</small></div><span>{r.type==='Lab'?r.result:r.dose}</span></div>)}</div>:<Empty text="No records yet."/>}</section>}
function Billing({patients,appointments,toast,go,openPatient,openPatientVisits}){const rows=patients.slice(0,8).map((p,i)=>({p,amount:500+(i%4)*250,status:i%3===0?'Pending':'Paid'}));return <div className="page"><PageHead title="Billing" sub="Patient balances, invoices and visit charges."/><div className="stats"><Stat label="Outstanding" value={'₹'+rows.filter(x=>x.status==='Pending').reduce((s,x)=>s+x.amount,0)} detail="Pending balances" onClick={()=>go('billing')}/><Stat label="Paid records" value={rows.filter(x=>x.status==='Paid').length} detail="Recent patient invoices" onClick={()=>go('billing')}/><Stat label="Appointments" value={appointments.length} detail="Visits in register" onClick={()=>go('appointments')}/></div><section className="card table-card"><table><thead><tr><th>Patient</th><th>Invoice</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>{rows.map((r,i)=><tr key={r.p.id}><td>{r.p.firstName} {r.p.lastName}</td><td>INV-{String(1001+i)}</td><td>₹{r.amount}</td><td><span className={'status '+(r.status==='Paid'?'status-green':'status-amber')}>{r.status}</span></td><td><div className="row-actions"><button onClick={()=>openPatient(r.p.id)}>Open patient</button><button onClick={()=>openPatientVisits(r.p.id)}>View visits</button></div></td></tr>)}</tbody></table></section></div>}
function Messages({messages,send,go,user,setMessages}){
 const [recipientMode,setRecipientMode]=useState('single');
 const inbox=normalizeMessages(messages).filter(m=>m.recipientIds.includes(user.id));
 const sent=normalizeMessages(messages).filter(m=>m.fromId===user.id);
 const [folder,setFolder]=useState('inbox');
 const people=USERS.filter(u=>u.id!==user.id);
 const markRead=id=>setMessages(items=>normalizeMessages(items).map(m=>m.id===id&&!m.readBy.includes(user.id)?{...m,readBy:[...m.readBy,user.id]}:m));
 const list=folder==='inbox'?inbox:sent;
 return <div className="page">
  <PageHead title="Messages" sub="Send private clinic messages to one person or several people." action={<button type="button" className="btn btn-secondary" onClick={()=>go('laboratory')}><Icon name="lab" size={15}/> Review lab results</button>}/>
  <div className="two-panel messages-layout">
   <section className="card">
    <div className="card-head"><div><h2>New message</h2><p>Choose exactly who should receive this message.</p></div></div>
    <form onSubmit={send} className="form-stack message-form">
      <fieldset className="recipient-mode"><legend>Send to</legend><label className="choice"><input type="radio" name="recipientMode" value="single" checked={recipientMode==='single'} onChange={()=>setRecipientMode('single')}/> One person</label><label className="choice"><input type="radio" name="recipientMode" value="multiple" checked={recipientMode==='multiple'} onChange={()=>setRecipientMode('multiple')}/> Multiple people</label></fieldset>
      {recipientMode==='single'?<label>Recipient<select className="field" name="recipient" defaultValue=""><option value="" disabled>Select one person</option>{people.map(u=><option key={u.id} value={u.id}>{u.role} · {u.email}</option>)}</select></label>:<div className="multi-recipient"><label>Select recipients</label><div className="recipient-list">{people.map(u=><label className="recipient-option" key={u.id}><input type="checkbox" name="recipients" value={u.id}/><span><b>{u.role}</b><small>{u.email}</small></span></label>)}</div><small className="field-help">Select two or more people to send the same message at once.</small></div>}
      <label>Message<textarea className="field textarea" name="message" required placeholder="Write your message..."></textarea></label>
      <button type="submit" className="btn btn-primary"><Icon name="message" size={15}/> Send message</button>
    </form>
   </section>
   <section className="card">
    <div className="card-head"><div><h2>{folder==='inbox'?'Inbox':'Sent messages'}</h2><p>{list.length} {list.length===1?'message':'messages'}</p></div><div className="message-tabs"><button type="button" className={folder==='inbox'?'active':''} onClick={()=>setFolder('inbox')}>Inbox</button><button type="button" className={folder==='sent'?'active':''} onClick={()=>setFolder('sent')}>Sent</button><button type="button" className="link-btn" onClick={()=>go('alerts')}>Alerts</button></div></div>
    <div className="record-list">{list.length?list.slice(0,20).map(m=>{
      const unread=folder==='inbox'&&!m.readBy.includes(user.id);
      const counterpart=folder==='inbox'?m.from:(m.recipientNames?.length?m.recipientNames.join(', '):'Clinic staff');
      return <article className={'message-row '+(unread?'unread':'')} key={m.id}><span className="avatar">{counterpart.slice(0,2).toUpperCase()}</span><div className="message-copy"><div className="message-meta"><b>{folder==='inbox'?`From ${counterpart}`:`To ${counterpart}`}</b><small>{new Date(m.at).toLocaleString()}</small></div><p>{m.text}</p>{folder==='inbox'&&<div className="message-row-footer"><span>{unread?'Unread':'Read'}</span>{unread&&<button type="button" className="link-btn" onClick={()=>markRead(m.id)}>Mark as read</button>}</div>}</div></article>
    }):<Empty text={folder==='inbox'?'No messages addressed to you.':'No sent messages yet.'}/>}</div>
   </section>
  </div>
 </div>
}

function Alerts({records,messages,go,review,user}){
 const labs=normalizeLabRecords(records).filter(r=>r.status!=='Reviewed');
 const inbox=normalizeMessages(messages).filter(m=>m.recipientIds.includes(user.id)&&!m.readBy.includes(user.id));
 const items=[
  ...labs.map(r=>({id:'lab-'+r.id,type:'Laboratory',title:'Laboratory result awaiting review',text:`${r.test}: ${r.result}`,action:'Review result',run:()=>review(r)})),
  ...inbox.slice(0,6).map(m=>({id:'msg-'+m.id,type:'Message',title:`Message from ${m.from}`,text:m.text,action:'Open messages',run:()=>go('messages')}))
 ];
 return <div className="page">
  <PageHead title="Alerts" sub="Clinical and operational items that need attention." action={<button type="button" className="btn btn-secondary" onClick={()=>go('messages')}><Icon name="message" size={15}/> Open messages</button>}/>
  <div className="alert-summary">
   <button type="button" className="card alert-stat alert-stat-button" onClick={()=>go('laboratory')}><span>Needs review</span><strong>{labs.length}</strong><small>Laboratory results</small></button>
   <button type="button" className="card alert-stat alert-stat-button" onClick={()=>go('messages')}><span>Messages</span><strong>{inbox.length}</strong><small>Clinic communications</small></button>
  </div>
  <section className="card alert-list">
   <div className="card-head"><div><h2>Attention items</h2><p>Open each item in its source workspace.</p></div></div>
   {items.length?<div>{items.map(i=><div className="alert-row" key={i.id}><div className="alert-icon"><Icon name={i.type==='Laboratory'?'lab':'message'} size={17}/></div><div className="alert-copy"><span>{i.type}</span><b>{i.title}</b><p>{i.text}</p></div><button type="button" className="btn btn-secondary alert-action" onClick={i.run}>{i.action}</button></div>)}</div>:<Empty text="No alerts require attention."/>}
  </section>
 </div>
}

function Reports({patients,appointments,providers,toast,go}){const completed=appointments.filter(a=>a.status==='Completed').length;const rate=appointments.length?Math.round(completed/appointments.length*100):0;return <div className="page"><PageHead title="Reports" sub="Operational snapshot for clinic management." action={<button className="btn btn-secondary" onClick={()=>window.print()}>Print report</button>}/><div className="report-grid"><section className="card report-card"><span>Patient register</span><strong>{patients.length}</strong><p>patients on file</p></section><section className="card report-card"><span>Appointments</span><strong>{appointments.length}</strong><p>scheduled and historical</p></section><section className="card report-card"><span>Completion rate</span><strong>{rate}%</strong><p>appointments completed</p></section><section className="card report-card"><span>Care team</span><strong>{providers.length}</strong><p>providers listed</p></section></div><section className="card"><div className="card-head"><div><h2>Operational checklist</h2><p>Open the corresponding workspace section.</p></div></div><div className="check-list"><button onClick={()=>go('patients')}>Patient demographics</button><button onClick={()=>go('appointments')}>Appointment status</button><button onClick={()=>go('laboratory')}>Outstanding laboratory work</button><button onClick={()=>go('billing')}>Pending billing</button></div></section></div>}

function Profile({user,logout,toast}){return <div className="page"><PageHead title="My profile" sub="Your clinic account and workspace access."/><section className="card profile-card"><div className="profile-hero"><div className="avatar large"><Icon name="user" size={24}/></div><div><h2>{user.role}</h2><p>{user.email}</p></div></div><div className="info-grid"><div><small>Role</small><b>{user.role}</b></div><div><small>Account</small><b>Active</b></div><div><small>Email</small><b>{user.email}</b></div><div><small>Clinic</small><b>VitaCare Clinic</b></div></div><div className="panel-actions"><button className="btn btn-danger" onClick={logout}><Icon name="logout" size={15}/> Sign out</button></div></section></div>}
