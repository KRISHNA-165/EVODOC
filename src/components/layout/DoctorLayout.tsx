import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const DoctorLayout: React.FC = () => {
  return (
    <div className="app-layout">
      <Sidebar role="doctor" />
      <div className="main-content">
        <TopBar 
          userName="Dr. Sarah Jenkins" 
          roleTitle="Doctor Portal" 
          switchRolePath="/nurse/appointments"
          switchRoleLabel="Nurse Portal"
          avatarUrl="/assets/images/dr_sarah.png"
        />
        <div className="page-container">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DoctorLayout;
