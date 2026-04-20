import React from 'react';
import { Bell, Search, UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface TopBarProps {
  userName: string;
  roleTitle: string;
  switchRolePath: string;
  switchRoleLabel: string;
  avatarUrl?: string;
}

const TopBar: React.FC<TopBarProps> = ({ userName, roleTitle, switchRolePath, switchRoleLabel, avatarUrl }) => {
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 600 }}>{roleTitle}</h2>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search patients..." 
            style={{
              padding: '8px 12px 8px 36px',
              borderRadius: '20px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-color)',
              outline: 'none',
              width: '240px',
              fontSize: '14px'
            }}
          />
        </div>
        
        <button className="btn btn-ghost" style={{ padding: '8px', borderRadius: '50%' }}>
          <Bell size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderLeft: '1px solid var(--border-color)', paddingLeft: '20px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>{userName}</div>
            <div 
              style={{ fontSize: '12px', color: 'var(--primary-color)', cursor: 'pointer' }}
              onClick={() => navigate(switchRolePath)}
            >
              Switch to {switchRoleLabel}
            </div>
          </div>
          {avatarUrl ? (
            <img 
              src={avatarUrl} 
              alt={userName} 
              style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary-color)' }}
            />
          ) : (
            <UserCircle size={36} color="var(--primary-color)" />
          )}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
