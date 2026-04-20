import React, { useState } from 'react';
import { useAppData } from '../../context/useAppData';
import type { Appointment } from '../../mockData';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, CheckCircle2 } from 'lucide-react';

const BookAppointment: React.FC = () => {
  const { patients, doctors, addAppointment } = useAppData();
  const navigate = useNavigate();


  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [type, setType] = useState('Routine Checkup');
  const [notes, setNotes] = useState('');

  const [isSuccess, setIsSuccess] = useState(false);

  const selectedDoctor = doctors.find(d => d.id === selectedDoctorId);
  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  const handleBooking = () => {
    if (!selectedPatientId || !selectedDoctorId || !date || !time) {
      alert("Please complete all required fields.");
      return;
    }

    const newAppointment: Appointment = {
      id: `a${Math.floor(Math.random() * 10000)}`,
      patientId: selectedPatientId,
      doctorId: selectedDoctorId,
      date,
      time,
      type,
      status: 'Scheduled',
      notes
    };

    addAppointment(newAppointment);
    setIsSuccess(true);
    setTimeout(() => {
      navigate('/nurse/appointments');
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
        <CheckCircle2 size={64} color="var(--success-color)" style={{ marginBottom: '24px' }} />
        <h2 style={{ fontSize: '24px', fontWeight: 600, color: 'var(--text-main)' }}>Appointment Confirmed!</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>The appointment has been successfully scheduled.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Register Appointment</h1>
        <p className="page-description">Schedule a new visit for a registered patient.</p>
      </div>

      <div style={{ display: 'flex', gap: '32px' }}>
        {/* Left Form Side */}
        <div style={{ flex: 1, maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="card">
            <h3 className="card-title"><User size={18} /> Select Patient</h3>
            <div className="form-group">
              <select 
                className="form-input" 
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
              >
                <option value="">-- Choose an existing patient --</option>
                {patients.map(p => (
                  <option key={p.id} value={p.id}>{p.fullName} ({p.dob})</option>
                ))}
              </select>
            </div>
            {selectedPatientId && (
              <div style={{ padding: '12px', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)', fontSize: '13px' }}>
                <strong>Contact:</strong> {selectedPatient?.contactNumber}<br/>
                <strong>Allergies:</strong> {selectedPatient?.medicalInfo.allergies.join(', ') || 'None reported'}
              </div>
            )}
          </div>

          <div className="card" style={{ opacity: selectedPatientId ? 1 : 0.5, pointerEvents: selectedPatientId ? 'auto' : 'none' }}>
             <h3 className="card-title">Select Doctor</h3>
             <div className="form-row">
               <div className="form-group" style={{ flex: 1 }}>
                 <select 
                   className="form-input" 
                   value={selectedDoctorId}
                   onChange={(e) => {
                     setSelectedDoctorId(e.target.value);
                     setTime(''); // reset time when doctor changes
                   }}
                 >
                   <option value="">-- Choose a physician --</option>
                   {doctors.map(d => (
                     <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                   ))}
                 </select>
               </div>
             </div>
          </div>

          <div className="card" style={{ opacity: selectedDoctorId ? 1 : 0.5, pointerEvents: selectedDoctorId ? 'auto' : 'none' }}>
            <h3 className="card-title">Schedule Details</h3>
            <div className="form-row" style={{ marginBottom: '16px' }}>
              <div className="form-group">
                <label className="form-label">Date</label>
                <div style={{ position: 'relative' }}>
                  <Calendar size={16} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-muted)' }} />
                  <input 
                    type="date" 
                    className="form-input" 
                    style={{ paddingLeft: '32px' }}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Time</label>
                <div style={{ position: 'relative' }}>
                  <Clock size={16} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-muted)' }} />
                  <select 
                    className="form-input" 
                    style={{ paddingLeft: '32px' }}
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    disabled={!selectedDoctorId || !date}
                  >
                    <option value="">-- Select --</option>
                    {selectedDoctor?.availability.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                {selectedDoctor && <div style={{ fontSize: '12px', marginTop: '4px', color: 'var(--primary-color)' }}>Based on doctor's availability</div>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Appointment Type</label>
              <select className="form-input" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="Routine Checkup">Routine Checkup</option>
                <option value="Consultation">Consultation</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Reason for Visit / Notes (<span style={{color:'var(--text-muted)'}}>Optional</span>)</label>
              <textarea 
                className="form-input" 
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Brief description of symptoms or reason for visit..."
              />
            </div>
          </div>

          <div>
             <button 
               className="btn btn-primary" 
               style={{ width: '100%', padding: '14px', fontSize: '16px' }}
               onClick={handleBooking}
               disabled={!selectedPatientId || !selectedDoctorId || !date || !time}
             >
               Confirm Booking
             </button>
          </div>

        </div>

        {/* Right Info Side */}
        <div style={{ width: '320px', display: 'none' /* We can show an appointment summary here if we want, ignoring for now to keep it simple */ }}>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
