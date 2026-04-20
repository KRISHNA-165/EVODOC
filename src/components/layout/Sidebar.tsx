import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, Settings, PlusCircle, Activity } from 'lucide-react';

interface SidebarProps {
  role: 'nurse' | 'doctor';
}

const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const location = useLocation();
  
  const nurseLinks = [
    { name: 'Schedules', path: '/nurse/appointments', icon: <Calendar size={20} /> },
    { name: 'New Intake', path: '/nurse/intake', icon: <PlusCircle size={20} /> },
    { name: 'Book Appointment', path: '/nurse/book', icon: <Activity size={20} /> }
  ];

  const doctorLinks = [
    { name: 'Dashboard', path: '/doctor/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Appointments', path: '/doctor/appointments', icon: <Calendar size={20} /> },
    { name: 'Patients', path: '/doctor/patients', icon: <Users size={20} /> }
  ];

  const links = role === 'nurse' ? nurseLinks : doctorLinks;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Activity color="var(--primary-color)" style={{ marginRight: '8px' }} />
        EvoDoc
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={`sidebar-link ${location.pathname.startsWith(link.path) ? 'active' : ''}`}
          >
            {link.icon}
            {link.name}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-link">
          <Settings size={20} />
          Settings
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
