import React, { useState } from 'react';
import type { ReactNode } from 'react';
import { initialPatients, initialAppointments, initialDoctors } from '../mockData';
import type { Patient, Appointment, Doctor, ClinicalNote } from '../mockData';
import { AppDataContext } from './AppDataContextDefinition';

export const AppDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [doctors] = useState<Doctor[]>(initialDoctors); // static for now

  const addPatient = (patient: Patient) => {
    setPatients((prev) => [...prev, patient]);
  };

  const updatePatient = (id: string, updates: Partial<Patient>) => {
    setPatients((prev) => prev.map((p) => p.id === id ? { ...p, ...updates } : p));
  };

  const addNoteToPatient = (patientId: string, note: ClinicalNote) => {
    setPatients((prev) => prev.map((p) => {
      if (p.id === patientId) {
        return { ...p, notes: [...(p.notes || []), note] };
      }
      return p;
    }));
  };

  const addAppointment = (appointment: Appointment) => {
    setAppointments((prev) => [...prev, appointment]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments((prev) => prev.map((a) => a.id === id ? { ...a, ...updates } : a));
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
  };

  return (
    <AppDataContext.Provider value={{
      patients,
      appointments,
      doctors,
      addPatient,
      updatePatient,
      addNoteToPatient,
      addAppointment,
      updateAppointment,
      updateAppointmentStatus
    }}>
      {children}
    </AppDataContext.Provider>
  );
};
