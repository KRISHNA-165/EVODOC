import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const NurseLayout: React.FC = () => {
  return (
    <div className="app-layout">
      <Sidebar role="nurse" />
      <div className="main-content">
        <TopBar 
          userName="Alice Smith (RN)" 
          roleTitle="Nurse Portal" 
          switchRolePath="/doctor/dashboard"
          switchRoleLabel="Doctor Portal"
        />
        <div className="page-container">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default NurseLayout;
