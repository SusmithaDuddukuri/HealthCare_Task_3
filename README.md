# VitaCare Clinic Management Portal

A responsive clinic management interface for front-desk, clinical and administrative workflows.

## Included workspaces

- Dashboard
- Patients and patient records
- Appointment scheduling and status workflow
- Care team directory
- Departments
- Prescriptions
- Laboratory results
- Billing overview
- Internal messages
- Operational reports
- Account profile and sign out

## Account access

The interface includes role-based clinic accounts for:

- Administrator — `admin@vitacare.com` / `admin123`
- Doctor — `doctor@vitacare.com` / `doctor123`
- Receptionist — `reception@vitacare.com` / `reception123`
- Nurse — `nurse@vitacare.com` / `nurse123`
- Patient — `patient@vitacare.com` / `patient123`

Access to navigation is adjusted according to the signed-in role.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the URL shown by Vite, normally `http://localhost:5173`.

For a production build:

```bash
npm run build
npm run preview
```

## Data behavior

Patient, appointment, clinical-note and workspace records are persisted in browser local storage so interactions remain immediate without unnecessary network requests.

For a production deployment, connect the existing interface to a secure server-side authentication service and protected clinical database. Passwords must never be stored or validated only in browser code for a real clinical deployment.

## Interface design

The interface uses hand-authored SVG line icons, restrained typography, conventional clinic terminology and responsive layouts. No generated icon library or image asset is required for the navigation system.

## Final readability update
- Reworked the Prescriptions workspace with a clearer medication form, summary cards, and readable prescription rows.
- Preserved laboratory and prescription records together in browser storage so saved prescriptions are not removed on reload.
- Added a final typography pass for long sentences, dense cards, table cells, appointment rows, laboratory records, messages, and alerts to prevent overlapping or clumped text.

## Messaging

The Messages workspace supports private clinic communication. A sender can choose one recipient or select multiple named recipients for the same message. Each message stores its intended recipients and is shown only in those recipients' inboxes. Unread received messages appear as a count beside Alerts and in the top Alerts control; opening or marking a message as read clears the corresponding unread alert. Sent messages are available in the Sent view.
