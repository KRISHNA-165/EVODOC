import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NurseLayout from './components/layout/NurseLayout';
import DoctorLayout from './components/layout/DoctorLayout';

// Shared

// Nurse Pages
import NurseAppointments from './pages/nurse/Appointments';
import PatientIntake from './pages/nurse/Intake';
import BookAppointment from './pages/nurse/BookAppointment';

// Doctor Pages
import DoctorDashboard from './pages/doctor/Dashboard';
import DoctorAppointments from './pages/doctor/Appointments';
import PatientDetails from './pages/doctor/PatientDetails';
import DoctorPatients from './pages/doctor/Patients';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/nurse/appointments" replace />} />
        
        {/* Nurse Portal */}
        <Route path="/nurse" element={<NurseLayout />}>
          <Route index element={<Navigate to="appointments" replace />} />
          <Route path="appointments" element={<NurseAppointments />} />
          <Route path="intake" element={<PatientIntake />} />
          <Route path="book" element={<BookAppointment />} />
        </Route>

        {/* Doctor Portal */}
        <Route path="/doctor" element={<DoctorLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DoctorDashboard />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="patients" element={<DoctorPatients />} />
          <Route path="patient/:id" element={<PatientDetails />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
