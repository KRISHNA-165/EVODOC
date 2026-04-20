export type Gender = 'Male' | 'Female' | 'Other';
export type AppointmentStatus = 'Scheduled' | 'Completed' | 'Cancelled';

export interface Patient {
  id: string;
  fullName: string;
  dob: string;
  gender: Gender;
  contactNumber: string;
  emergencyContact: {
    name: string;
    relation: string;
    contact: string;
  };
  medicalInfo: {
    bloodGroup: string;
    allergies: string[];
    chronicConditions: string[];
    currentMedications: string[];
  };
  lastVisit?: string;
  notes?: ClinicalNote[];
}

export interface ClinicalNote {
  id: string;
  date: string;
  doctorName: string;
  content: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  availability: string[]; // E.g., ["09:00", "10:00", "11:00"]
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  type: string; // Follow-up, Routine Checkup, etc.
  status: AppointmentStatus;
  notes: string;
}

export const initialDoctors: Doctor[] = [
  { id: 'd1', name: 'Dr. Sarah Jenkins', specialty: 'General Practitioner', availability: ['09:00', '10:00', '13:00', '15:00'] },
  { id: 'd2', name: 'Dr. Mark Sloan', specialty: 'Cardiologist', availability: ['10:00', '11:00', '14:00'] },
  { id: 'd3', name: 'Dr. Emily Chen', specialty: 'Pediatrician', availability: ['09:30', '11:30', '14:30', '16:00'] },
];

export const initialPatients: Patient[] = [
  {
    id: 'p1',
    fullName: 'Eleanor H. Sterling',
    dob: '1975-04-12',
    gender: 'Female',
    contactNumber: '+1 555-0198',
    emergencyContact: {
      name: 'Tom Sterling',
      relation: 'Husband',
      contact: '+1 555-0199'
    },
    medicalInfo: {
      bloodGroup: 'O+',
      allergies: ['Penicillin', 'Peanuts'],
      chronicConditions: ['Hypertension'],
      currentMedications: ['Lisinopril 10mg']
    },
    lastVisit: '2026-03-15',
    notes: [
      { id: 'n1', date: '2026-03-15', doctorName: 'Dr. Sarah Jenkins', content: 'Patient complained of mild headaches. Blood pressure slightly elevated. Advised to continue medication and monitor.' }
    ]
  },
  {
    id: 'p2',
    fullName: 'David M. Harper',
    dob: '1982-08-22',
    gender: 'Male',
    contactNumber: '+1 555-0211',
    emergencyContact: {
      name: 'Sarah Harper',
      relation: 'Wife',
      contact: '+1 555-0212'
    },
    medicalInfo: {
      bloodGroup: 'A-',
      allergies: [],
      chronicConditions: ['Asthma'],
      currentMedications: ['Albuterol inhaler']
    },
    lastVisit: '2026-04-01'
  }
];

export const initialAppointments: Appointment[] = [
  {
    id: 'a1',
    patientId: 'p1',
    doctorId: 'd1',
    date: '2026-04-14',
    time: '10:00',
    type: 'Follow-up',
    status: 'Scheduled',
    notes: 'Regular checkup for hypertension'
  },
  {
    id: 'a2',
    patientId: 'p2',
    doctorId: 'd2',
    date: '2026-04-14',
    time: '11:00',
    type: 'Consultation',
    status: 'Completed',
    notes: 'Chest tightness reported'
  },
  {
    id: 'a3',
    patientId: 'p1',
    doctorId: 'd1',
    date: '2026-04-15',
    time: '09:00',
    type: 'Routine Checkup',
    status: 'Scheduled',
    notes: ''
  }
];
