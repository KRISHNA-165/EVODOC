import React, { useState } from 'react';
import { useAppData } from '../../context/useAppData';
import type { Patient, Gender } from '../../mockData';
import { useNavigate } from 'react-router-dom';

const PatientIntake: React.FC = () => {
  const { addPatient } = useAppData();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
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

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.dob) newErrors.dob = 'Date of Birth is required';
    if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact number is required';
    if (!formData.emergencyName.trim()) newErrors.emergencyName = 'Emergency contact name is required';
    if (!formData.emergencyContact.trim()) newErrors.emergencyContact = 'Emergency contact number is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newPatient: Patient = {
      id: `p${Math.floor(Math.random() * 10000)}`,
      fullName: formData.fullName,
      dob: formData.dob,
      gender: formData.gender,
      contactNumber: formData.contactNumber,
      emergencyContact: {
        name: formData.emergencyName,
        relation: formData.emergencyRelation,
        contact: formData.emergencyContact
      },
      medicalInfo: {
        bloodGroup: formData.bloodGroup,
        allergies: formData.allergies.split(',').map(s => s.trim()).filter(Boolean),
        chronicConditions: formData.chronicConditions.split(',').map(s => s.trim()).filter(Boolean),
        currentMedications: formData.currentMedications.split(',').map(s => s.trim()).filter(Boolean),
      }
    };

    addPatient(newPatient);
    alert('Patient registered successfully!');
    navigate('/nurse/appointments');
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">New Patient Intake</h1>
        <p className="page-description">Register a new patient into the system. Ensure all mandatory fields are filled.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '24px', maxWidth: '800px' }}>
        
        {/* Section 1: Personal Information */}
        <div className="card">
          <h3 className="card-title">Personal Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input type="text" name="fullName" className="form-input" value={formData.fullName} onChange={handleChange} placeholder="e.g. Jane Doe" />
              {errors.fullName && <span style={{ color: 'var(--danger-color)', fontSize: '12px' }}>{errors.fullName}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Date of Birth *</label>
              <input type="date" name="dob" className="form-input" value={formData.dob} onChange={handleChange} />
              {errors.dob && <span style={{ color: 'var(--danger-color)', fontSize: '12px' }}>{errors.dob}</span>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Gender</label>
              <select name="gender" className="form-input" value={formData.gender} onChange={handleChange}>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Contact Number *</label>
              <input type="tel" name="contactNumber" className="form-input" value={formData.contactNumber} onChange={handleChange} placeholder="+1 555-0000" />
              {errors.contactNumber && <span style={{ color: 'var(--danger-color)', fontSize: '12px' }}>{errors.contactNumber}</span>}
            </div>
          </div>
        </div>

        {/* Section 2: Emergency Contact */}
        <div className="card">
          <h3 className="card-title">Emergency Contact</h3>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Contact Name *</label>
              <input type="text" name="emergencyName" className="form-input" value={formData.emergencyName} onChange={handleChange} placeholder="e.g. John Doe" />
              {errors.emergencyName && <span style={{ color: 'var(--danger-color)', fontSize: '12px' }}>{errors.emergencyName}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Relationship to Patient</label>
              <input type="text" name="emergencyRelation" className="form-input" value={formData.emergencyRelation} onChange={handleChange} placeholder="e.g. Spouse" />
            </div>
          </div>
          <div className="form-group" style={{ maxWidth: '400px' }}>
            <label className="form-label">Emergency Phone *</label>
            <input type="tel" name="emergencyContact" className="form-input" value={formData.emergencyContact} onChange={handleChange} placeholder="+1 555-0001" />
            {errors.emergencyContact && <span style={{ color: 'var(--danger-color)', fontSize: '12px' }}>{errors.emergencyContact}</span>}
          </div>
        </div>

        {/* Section 3: Medical Information */}
        <div className="card">
          <h3 className="card-title">Medical Details (Optional)</h3>
          <div className="form-group" style={{ maxWidth: '200px' }}>
            <label className="form-label">Blood Group</label>
            <select name="bloodGroup" className="form-input" value={formData.bloodGroup} onChange={handleChange}>
              <option value="">Select...</option>
              <option value="A+">A+</option><option value="A-">A-</option>
              <option value="B+">B+</option><option value="B-">B-</option>
              <option value="AB+">AB+</option><option value="AB-">AB-</option>
              <option value="O+">O+</option><option value="O-">O-</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Allergies (comma separated)</label>
            <input type="text" name="allergies" className="form-input" value={formData.allergies} onChange={handleChange} placeholder="e.g. Peanuts, Penicillin" />
          </div>

          <div className="form-group">
            <label className="form-label">Chronic Conditions (comma separated)</label>
            <input type="text" name="chronicConditions" className="form-input" value={formData.chronicConditions} onChange={handleChange} placeholder="e.g. Asthma, Diabetes" />
          </div>

          <div className="form-group">
            <label className="form-label">Current Medications (comma separated)</label>
            <input type="text" name="currentMedications" className="form-input" value={formData.currentMedications} onChange={handleChange} placeholder="e.g. Ibuprofen 200mg" />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '16px' }}>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/nurse/appointments')}>Cancel</button>
          <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }}>Save Patient Record</button>
        </div>
      </form>
    </div>
  );
};

export default PatientIntake;
