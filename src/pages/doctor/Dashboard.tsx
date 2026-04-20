import React from 'react';
import { useAppData } from '../../context/useAppData';
import { Calendar, Activity, Bell, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DoctorDashboard: React.FC = () => {
  const { appointments, patients } = useAppData();
  
  // Dashboard is assumed to be for Dr. Sarah Jenkins (d1)
  const myAppointments = appointments.filter(a => a.doctorId === 'd1');
  
  const today = new Date('2026-04-14');
  const todayApps = myAppointments.filter(a => a.date === '2026-04-14');
  const weekApps = myAppointments.filter((appointment) => {
    const appointmentDate = new Date(appointment.date);
    const daysAway = (appointmentDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    return daysAway >= 0 && daysAway < 7;
  });
  const upcomingApps = myAppointments.filter(a => a.status === 'Scheduled');

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #0b6058 0%, #118c81 100%)',
        borderRadius: 'var(--radius-lg)',
        padding: '40px 48px',
        color: 'white',
        marginBottom: '32px',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Soft glassmorphism overlay decorations */}
        <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-40%', right: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%' }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.02em', color: 'white' }}>Welcome back, Dr. Jenkins</h1>
          <p style={{ fontSize: '16px', opacity: 0.9, maxWidth: '400px' }}>Here is your clinical overview. You have {todayApps.length} appointments scheduled for today.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '24px' }}>
        
        {/* Metric Cards */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)' }}>
            <Calendar size={28} />
          </div>
          <div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Appointments Today</div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-main)' }}>{todayApps.length}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: 'var(--info-light)', color: 'var(--info-color)' }}>
            <Activity size={28} />
          </div>
          <div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Appointments This Week</div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-main)' }}>{weekApps.length}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: 'var(--success-light)', color: 'var(--success-color)' }}>
            <Activity size={28} />
          </div>
          <div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Scheduled</div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-main)' }}>{upcomingApps.length}</div>
          </div>
        </div>

        <div className="card" style={{ backgroundColor: 'var(--primary-color)', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
           <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px', color: 'white' }}>Quick Start Routine</h3>
           <p style={{ fontSize: '13px', opacity: 0.9, marginBottom: '20px', lineHeight: 1.5 }}>View your immediate next appointment and begin charting.</p>
           <Link to="/doctor/appointments" className="btn" style={{ backgroundColor: 'white', color: 'var(--primary-color)', width: 'fit-content', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
             Begin Session <ArrowRight size={16} />
           </Link>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
        
        {/* Left Col - Activity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card">
            <h3 className="card-title">Recent Patient Activity</h3>
            <div className="table-container">
              <table className="table">
                <tbody>
                  {patients.slice(0, 3).map(p => (
                    <tr key={p.id}>
                      <td style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 0' }}>
                        <img 
                          src="/assets/images/patient_avatar.png" 
                          alt="Patient" 
                          style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', background: 'var(--bg-color)', border: '1px solid var(--border-color)' }}
                        />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '15px' }}><Link to={`/doctor/patient/${p.id}`} style={{ color: 'var(--text-main)' }}>{p.fullName}</Link></div>
                          <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>Updated {p.lastVisit || 'recently'}</div>
                        </div>
                      </td>
                      <td style={{ textAlign: 'right', padding: '16px 0' }}>
                        <Link to={`/doctor/patient/${p.id}`} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>View Record</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Col - Notifications */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card">
            <h3 className="card-title">Alerts & Notifications</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              <div style={{ display: 'flex', gap: '12px', padding: '12px', backgroundColor: 'var(--danger-light)', borderRadius: 'var(--radius-md)' }}>
                <Bell color="var(--danger-color)" size={18} style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '4px' }}>Critical Lab Results</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Eleanor Sterling's lab tests are ready for review.</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', padding: '12px', backgroundColor: 'var(--warning-light)', borderRadius: 'var(--radius-md)' }}>
                <Bell color="var(--warning-color)" size={18} style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '4px' }}>Schedule Adherence</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>You are currently running 10 minutes behind schedule.</div>
                </div>
              </div>

            </div>
          </div>
          <div className="card">
            <h3 className="card-title">Quick Links</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link className="btn btn-secondary" to="/doctor/appointments">View Schedule</Link>
              <Link className="btn btn-secondary" to="/doctor/patient/p1">Open Recent Patient</Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DoctorDashboard;
