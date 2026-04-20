import React, { useState } from 'react';
import { useAppData } from '../../context/useAppData';
import { Calendar, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const DoctorAppointments: React.FC = () => {
  const { appointments, patients } = useAppData();
  
  // Assume Dr. Sarah Jenkins (d1)
  const myAppointments = appointments.filter(a => a.doctorId === 'd1');
  
  const [tab, setTab] = useState<'Upcoming' | 'Past'>('Upcoming');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  const filteredAppointments = myAppointments.filter(app => {
    const isUpcoming = app.status === 'Scheduled';
    if (tab === 'Upcoming' && !isUpcoming) return false;
    if (tab === 'Past' && isUpcoming) return false;

    const patient = patients.find(p => p.id === app.patientId);
    const matchesSearch = patient?.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = !dateFilter || app.date === dateFilter;
    
    return matchesSearch && matchesDate;
  });

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Clinical Schedule</h1>
          <p className="page-description">Manage your past and upcoming consultations.</p>
        </div>
      </div>

      <div className="card">
        
        {/* Tabs and Filters */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
          
          <div style={{ display: 'flex', gap: '24px' }}>
            <button 
              style={{ fontSize: '14px', fontWeight: 600, color: tab === 'Upcoming' ? 'var(--primary-color)' : 'var(--text-muted)', borderBottom: tab === 'Upcoming' ? '2px solid var(--primary-color)' : 'none', paddingBottom: '4px' }}
              onClick={() => setTab('Upcoming')}
            >
              Upcoming ({myAppointments.filter(a => a.status === 'Scheduled').length})
            </button>
            <button 
              style={{ fontSize: '14px', fontWeight: 600, color: tab === 'Past' ? 'var(--primary-color)' : 'var(--text-muted)', borderBottom: tab === 'Past' ? '2px solid var(--primary-color)' : 'none', paddingBottom: '4px' }}
              onClick={() => setTab('Past')}
            >
              Past ({myAppointments.filter(a => a.status !== 'Scheduled').length})
            </button>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                className="form-input" 
                placeholder="Search patient..." 
                style={{ paddingLeft: '32px' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <input
              className="form-input"
              type="date"
              style={{ width: '170px' }}
              value={dateFilter}
              onChange={(event) => setDateFilter(event.target.value)}
              aria-label="Filter appointments by date"
            />
            {(searchTerm || dateFilter) && (
              <button className="btn btn-secondary" onClick={() => {
                setSearchTerm('');
                setDateFilter('');
              }}>
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Appointment List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredAppointments.length > 0 ? filteredAppointments.map(app => {
            const patient = patients.find(p => p.id === app.patientId);
            
            return (
              <div key={app.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <img 
                    src="/assets/images/patient_avatar.png" 
                    alt="Patient" 
                    style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', background: 'var(--bg-color)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '4px' }}>{patient?.fullName}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', gap: '12px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={12} /> {app.date} • {app.time}</span>
                      <span>{app.type}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                   {app.status === 'Scheduled' && <span className="badge badge-info" style={{boxShadow: '0 2px 4px rgba(59,130,246,0.2)'}}>{app.status}</span>}
                   {app.status === 'Completed' && <span className="badge badge-success">{app.status}</span>}
                   {app.status === 'Cancelled' && <span className="badge badge-danger">{app.status}</span>}
                   <Link to={`/doctor/patient/${app.patientId}`} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                     View Profile
                   </Link>
                </div>
              </div>
            );
          }) : (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
              No appointments found in this category.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default DoctorAppointments;
