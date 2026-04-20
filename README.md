# EvoDoc Frontend Task

Desktop healthcare portal prototype for EvoDoc's frontend recruitment task. The app includes separate nurse/receptionist and doctor workspaces for patient intake, appointment management, clinical schedules, and patient records.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- Lucide React icons
- Local mock data with shared React state

## Run Locally

```bash
npm install
npm run dev
```

The Vite dev server will print a local URL, usually `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Quality Checks

```bash
npm run lint
```

## Main Routes

- `/nurse/appointments` - receptionist appointment list with search, date, doctor, and status filters
- `/nurse/intake` - new patient intake form with grouped sections and validation
- `/nurse/book` - appointment registration for existing patients with doctor availability
- `/doctor/dashboard` - doctor overview with daily and weekly appointment metrics, patient activity, alerts, and quick links
- `/doctor/appointments` - doctor schedule with upcoming/past views, patient search, date filtering, and patient record links
- `/doctor/patients` - patient record list
- `/doctor/patient/:id` - patient details, medical history, clinical notes, visit history, and record update form

## Decisions and Trade-offs

- The task focuses on frontend behavior, so data is stored in React state from mock data instead of a backend API.
- Authentication is simulated with a fixed doctor profile, Dr. Sarah Jenkins.
- Appointment availability is represented with predefined time slots per doctor.
- New patients are registered through the intake form; appointment booking then supports returning patients from the shared patient list.
- Form validation covers required fields and clear submission states without adding a heavier form library.

## Submission Notes

Before final submission, deploy the built app to Vercel, Netlify, or another static host, then share both the public GitHub repository link and the live deployment link.
