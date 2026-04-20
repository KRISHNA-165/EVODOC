import React, { useState } from 'react';
import { useAppData } from '../../context/useAppData';
import { Calendar, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Appointment, AppointmentStatus } from '../../mockData';

const appointmentTypes = ['Routine Checkup', 'Consultation', 'Follow-up', 'Emergency'];
const statuses: AppointmentStatus[] = ['Scheduled', 'Completed', 'Cancelled'];

const NurseAppointments: React.FC = () => {
  const { appointments, patients, doctors, updateAppointment, updateAppointmentStatus } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [doctorFilter, setDoctorFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedAppointmentId, setSelectedAppointmentId] = useState('');
  const [editingAppointmentId, setEditingAppointmentId] = useState('');
  const [editData, setEditData] = useState({
    doctorId: '',
    date: '',
    time: '',
    type: 'Routine Checkup',
    status: 'Scheduled' as AppointmentStatus,
    notes: ''
  });

  const selectedAppointment = appointments.find((appointment) => appointment.id === selectedAppointmentId);

  const filteredAppointments = appointments.filter((appointment) => {
    const patient = patients.find((p) => p.id === appointment.patientId);
    const matchesSearch = patient?.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || appointment.status === statusFilter;
    const matchesDoctor = doctorFilter === 'All' || appointment.doctorId === doctorFilter;
    const matchesDate = !dateFilter || appointment.date === dateFilter;
    return matchesSearch && matchesStatus && matchesDoctor && matchesDate;
  });

  const getBadgeClass = (status: Appointment['status']) => {
    if (status === 'Scheduled') return 'badge-info';
    if (status === 'Completed') return 'badge-success';
    if (status === 'Cancelled') return 'badge-danger';
    return 'badge-neutral';
  };

  const openEdit = (appointment: Appointment) => {
    setEditingAppointmentId(appointment.id);
    setSelectedAppointmentId(appointment.id);
    setEditData({
      doctorId: appointment.doctorId,
      date: appointment.date,
      time: appointment.time,
      type: appointment.type,
      status: appointment.status,
      notes: appointment.notes
    });
  };

  const handleEditChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setEditData({ ...editData, [event.target.name]: event.target.value });
  };

  const saveAppointment = (event: React.FormEvent) => {
    event.preventDefault();
    updateAppointment(editingAppointmentId, editData);
    setEditingAppointmentId('');
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setDoctorFilter('All');
    setDateFilter('');
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Schedules</h1>
          <p className="page-description">Manage appointments for all doctors today.</p>
        </div>
        <Link to="/nurse/book" className="btn btn-primary">
          + New Registration
        </Link>
      </div>

      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 1fr) 180px 220px 180px auto', gap: '16px', marginBottom: '24px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-input"
              placeholder="Search by patient name..."
              style={{ paddingLeft: '36px' }}
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <input className="form-input" type="date" value={dateFilter} onChange={(event) => setDateFilter(event.target.value)} aria-label="Filter by date" />

          <select className="form-input" value={doctorFilter} onChange={(event) => setDoctorFilter(event.target.value)}>
            <option value="All">All Doctors</option>
            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
            ))}
          </select>

          <select className="form-input" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="All">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>

          <button className="btn btn-secondary" onClick={clearFilters}>Clear</button>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Time (Date)</th>
                <th>Type</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.length > 0 ? filteredAppointments.map((appointment) => {
                const patient = patients.find((p) => p.id === appointment.patientId);
                const doctor = doctors.find((d) => d.id === appointment.doctorId);

                return (
                  <tr key={appointment.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img src="/assets/images/patient_avatar.png" alt="Patient" style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--border-color)', objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{patient?.fullName}</div>
                          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{patient?.contactNumber}</div>
                        </div>
                      </div>
                    </td>
                    <td>{doctor?.name}</td>
                    <td>
                      <div>{appointment.time}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}><Calendar size={12} style={{ display: 'inline', marginBottom: '-2px' }} /> {appointment.date}</div>
                    </td>
                    <td>{appointment.type}</td>
                    <td>
                      <span className={`badge ${getBadgeClass(appointment.status)}`}>{appointment.status}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button className="btn btn-ghost" style={{ fontSize: '12px', padding: '4px 8px' }} onClick={() => setSelectedAppointmentId(appointment.id)}>
                          View
                        </button>
                        <button className="btn btn-ghost" style={{ fontSize: '12px', padding: '4px 8px' }} onClick={() => openEdit(appointment)}>
                          Edit
                        </button>
                        {appointment.status === 'Scheduled' && (
                          <button className="btn btn-ghost" style={{ fontSize: '12px', padding: '4px 8px' }} onClick={() => updateAppointmentStatus(appointment.id, 'Completed')}>
                            Complete
                          </button>
                        )}
                        {appointment.status === 'Scheduled' && (
                          <button className="btn btn-ghost" style={{ fontSize: '12px', padding: '4px 8px', color: 'var(--danger-color)' }} onClick={() => updateAppointmentStatus(appointment.id, 'Cancelled')}>
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                    No appointments found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedAppointment && (
        <div className="card" style={{ marginTop: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
            <h3 className="card-title" style={{ marginBottom: 0 }}>Appointment Details</h3>
            <button className="btn btn-secondary" onClick={() => {
              setSelectedAppointmentId('');
              setEditingAppointmentId('');
            }}>
              Close
            </button>
          </div>

          {editingAppointmentId === selectedAppointment.id ? (
            <form onSubmit={saveAppointment}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Doctor</label>
                  <select className="form-input" name="doctorId" value={editData.doctorId} onChange={handleEditChange}>
                    {doctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input className="form-input" type="date" name="date" value={editData.date} onChange={handleEditChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Time</label>
                  <input className="form-input" type="time" name="time" value={editData.time} onChange={handleEditChange} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Appointment Type</label>
                  <select className="form-input" name="type" value={editData.type} onChange={handleEditChange}>
                    {appointmentTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-input" name="status" value={editData.status} onChange={handleEditChange}>
                    {statuses.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Notes</label>
                <textarea className="form-input" rows={3} name="notes" value={editData.notes} onChange={handleEditChange} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setEditingAppointmentId('')}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
              <div><strong>Patient:</strong><br />{patients.find((p) => p.id === selectedAppointment.patientId)?.fullName}</div>
              <div><strong>Doctor:</strong><br />{doctors.find((d) => d.id === selectedAppointment.doctorId)?.name}</div>
              <div><strong>Date and Time:</strong><br />{selectedAppointment.date} at {selectedAppointment.time}</div>
              <div><strong>Type:</strong><br />{selectedAppointment.type}</div>
              <div><strong>Status:</strong><br /><span className={`badge ${getBadgeClass(selectedAppointment.status)}`}>{selectedAppointment.status}</span></div>
              <div><strong>Notes:</strong><br />{selectedAppointment.notes || 'No notes added'}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NurseAppointments;
