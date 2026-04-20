import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/useAppData';
import { User, Phone, Droplet, AlertTriangle, Activity, Edit3, Plus } from 'lucide-react';
import type { ClinicalNote, Gender } from '../../mockData';

type PatientTab = 'Overview' | 'History' | 'Clinical Notes';

const listFromText = (value: string) => value.split(',').map((item) => item.trim()).filter(Boolean);
const referenceDate = new Date('2026-04-20');

const PatientDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { patients, appointments, addNoteToPatient, updatePatient } = useAppData();

  const [activeTab, setActiveTab] = useState<PatientTab>('Overview');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const patient = patients.find((p) => p.id === id);
  const patientAppointments = appointments.filter((appointment) => appointment.patientId === id);

  const [editData, setEditData] = useState({
    fullName: '',
    dob: '',
    gender: 'Female' as Gender,
    contactNumber: '',
    emergencyName: '',
    emergencyRelation: '',
    emergencyContact: '',
    bloodGroup: '',
    allergies: '',
    chronicConditions: '',
    currentMedications: ''
  });

  if (!patient) {
    return (
      <div className="card">
        Patient not found.
        <button className="btn btn-secondary" style={{ marginLeft: '12px' }} onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  const calculateAge = (dob: string) => {
    const diff = referenceDate.getTime() - new Date(dob).getTime();
    return Math.abs(new Date(diff).getUTCFullYear() - 1970);
  };

  const openEditForm = () => {
    setEditData({
      fullName: patient.fullName,
      dob: patient.dob,
      gender: patient.gender,
      contactNumber: patient.contactNumber,
      emergencyName: patient.emergencyContact.name,
      emergencyRelation: patient.emergencyContact.relation,
      emergencyContact: patient.emergencyContact.contact,
      bloodGroup: patient.medicalInfo.bloodGroup,
      allergies: patient.medicalInfo.allergies.join(', '),
      chronicConditions: patient.medicalInfo.chronicConditions.join(', '),
      currentMedications: patient.medicalInfo.currentMedications.join(', ')
    });
    setIsEditing(true);
  };

  const handleEditChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditData({ ...editData, [event.target.name]: event.target.value });
  };

  const handleSaveRecord = (event: React.FormEvent) => {
    event.preventDefault();
    updatePatient(patient.id, {
      fullName: editData.fullName,
      dob: editData.dob,
      gender: editData.gender,
      contactNumber: editData.contactNumber,
      emergencyContact: {
        name: editData.emergencyName,
        relation: editData.emergencyRelation,
        contact: editData.emergencyContact
      },
      medicalInfo: {
        bloodGroup: editData.bloodGroup,
        allergies: listFromText(editData.allergies),
        chronicConditions: listFromText(editData.chronicConditions),
        currentMedications: listFromText(editData.currentMedications)
      }
    });
    setIsEditing(false);
  };

  const handleAddNote = () => {
    if (!newNoteContent.trim()) return;

    const newNote: ClinicalNote = {
      id: `n${(patient.notes?.length || 0) + 1}`,
      date: '2026-04-20',
      doctorName: 'Dr. Sarah Jenkins',
      content: newNoteContent
    };

    addNoteToPatient(patient.id, newNote);
    setNewNoteContent('');
    setActiveTab('Clinical Notes');
  };

  return (
    <div>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '24px' }}>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <img
            src="/assets/images/patient_avatar.png"
            alt="Patient"
            style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', background: 'var(--bg-color)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
          />
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 8px 0', color: 'var(--text-main)' }}>{patient.fullName}</h1>
            <div style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)', fontSize: '14px', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><User size={14} /> {patient.gender}, {calculateAge(patient.dob)} yrs</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={14} /> {patient.contactNumber}</span>
              <span>DOB: {patient.dob}</span>
            </div>
          </div>
        </div>
        <button className="btn btn-secondary" onClick={openEditForm}>
          <Edit3 size={16} /> Update Record
        </button>
      </div>

      {isEditing && (
        <form className="card" style={{ marginBottom: '24px' }} onSubmit={handleSaveRecord}>
          <h3 className="card-title">Update Patient Record</h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" name="fullName" value={editData.fullName} onChange={handleEditChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Date of Birth</label>
              <input className="form-input" type="date" name="dob" value={editData.dob} onChange={handleEditChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Gender</label>
              <select className="form-input" name="gender" value={editData.gender} onChange={handleEditChange}>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Contact Number</label>
              <input className="form-input" name="contactNumber" value={editData.contactNumber} onChange={handleEditChange} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Emergency Contact Name</label>
              <input className="form-input" name="emergencyName" value={editData.emergencyName} onChange={handleEditChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Relationship</label>
              <input className="form-input" name="emergencyRelation" value={editData.emergencyRelation} onChange={handleEditChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Emergency Phone</label>
              <input className="form-input" name="emergencyContact" value={editData.emergencyContact} onChange={handleEditChange} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Blood Group</label>
              <input className="form-input" name="bloodGroup" value={editData.bloodGroup} onChange={handleEditChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Allergies</label>
              <input className="form-input" name="allergies" value={editData.allergies} onChange={handleEditChange} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Chronic Conditions</label>
              <input className="form-input" name="chronicConditions" value={editData.chronicConditions} onChange={handleEditChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Current Medications</label>
              <input className="form-input" name="currentMedications" value={editData.currentMedications} onChange={handleEditChange} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Record</button>
          </div>
        </form>
      )}

      <div style={{ display: 'flex', gap: '24px' }}>
        <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card" style={{ padding: '0' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {(['Overview', 'History', 'Clinical Notes'] as PatientTab[]).map((tab) => (
                <button
                  key={tab}
                  style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: activeTab === tab ? 600 : 500,
                    color: activeTab === tab ? 'var(--primary-color)' : 'var(--text-muted)',
                    backgroundColor: activeTab === tab ? 'var(--primary-light)' : 'transparent',
                    borderLeft: activeTab === tab ? '4px solid var(--primary-color)' : '4px solid transparent',
                    borderRadius: activeTab === tab ? '0 8px 8px 0' : '0',
                    cursor: 'pointer'
                  }}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="card-title" style={{ fontSize: '14px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>At a glance</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Droplet color="var(--danger-color)" size={20} />
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Blood Group</div>
                  <div style={{ fontWeight: 600 }}>{patient.medicalInfo.bloodGroup || 'Unknown'}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <AlertTriangle color="var(--warning-color)" size={20} />
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Allergies</div>
                  <div style={{ fontWeight: 600 }}>{patient.medicalInfo.allergies.length > 0 ? patient.medicalInfo.allergies.join(', ') : 'None Reported'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          {activeTab === 'Overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="card">
                <h3 className="card-title"><Activity size={18} /> Chronic Conditions</h3>
                {patient.medicalInfo.chronicConditions.length > 0 ? (
                  <ul style={{ paddingLeft: '24px', lineHeight: '1.6' }}>
                    {patient.medicalInfo.chronicConditions.map((condition) => <li key={condition}>{condition}</li>)}
                  </ul>
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No chronic conditions reported.</p>
                )}
              </div>

              <div className="card">
                <h3 className="card-title">Current Medications</h3>
                {patient.medicalInfo.currentMedications.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {patient.medicalInfo.currentMedications.map((medication) => (
                      <span key={medication} className="badge badge-neutral" style={{ padding: '6px 12px', fontSize: '13px' }}>
                        {medication}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No medications currently prescribed.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'Clinical Notes' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="card" style={{ backgroundColor: 'var(--bg-color)', borderStyle: 'dashed' }}>
                <h3 className="card-title" style={{ fontSize: '14px' }}>Add New Clinical Note</h3>
                <textarea
                  className="form-input"
                  rows={4}
                  placeholder="Record patient observations, diagnosis, or treatment plan here..."
                  style={{ backgroundColor: 'white', marginBottom: '12px' }}
                  value={newNoteContent}
                  onChange={(event) => setNewNoteContent(event.target.value)}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn btn-primary" onClick={handleAddNote} disabled={!newNoteContent.trim()}>
                    <Plus size={16} /> Save Note
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {patient.notes && patient.notes.length > 0 ? (
                  [...patient.notes].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((note) => (
                    <div key={note.id} className="card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
                        <div style={{ fontWeight: 600 }}>{note.doctorName}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{note.date}</div>
                      </div>
                      <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-main)', whiteSpace: 'pre-wrap' }}>
                        {note.content}
                      </p>
                    </div>
                  ))
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                    No clinical notes found for this patient.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'History' && (
            <div className="card">
              <h3 className="card-title">Past Visits Summary</h3>
              {patientAppointments.length > 0 ? (
                <div className="table-container">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patientAppointments.map((appointment) => (
                        <tr key={appointment.id}>
                          <td>{appointment.date}</td>
                          <td>{appointment.time}</td>
                          <td>{appointment.type}</td>
                          <td><span className="badge badge-neutral">{appointment.status}</span></td>
                          <td>{appointment.notes || 'No notes added'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>No visit history found for this patient.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;
