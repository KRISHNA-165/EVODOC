import React from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/useAppData';

const DoctorPatients: React.FC = () => {
  const { patients } = useAppData();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Patients</h1>
        <p className="page-description">Open patient records and review medical context before consultations.</p>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Contact</th>
                <th>Last Visit</th>
                <th>Allergies</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.fullName}</td>
                  <td>{patient.contactNumber}</td>
                  <td>{patient.lastVisit || 'No visits yet'}</td>
                  <td>{patient.medicalInfo.allergies.length > 0 ? patient.medicalInfo.allergies.join(', ') : 'None reported'}</td>
                  <td>
                    <Link className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} to={`/doctor/patient/${patient.id}`}>
                      View Record
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorPatients;
