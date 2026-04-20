import { createContext } from 'react';
import type { Patient, Appointment, Doctor, ClinicalNote } from '../mockData';

export interface AppDataContextType {
  patients: Patient[];
  appointments: Appointment[];
  doctors: Doctor[];
  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  addNoteToPatient: (patientId: string, note: ClinicalNote) => void;
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
}

export const AppDataContext = createContext<AppDataContextType | undefined>(undefined);
