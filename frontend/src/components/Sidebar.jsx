import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '◈', roles: ['viewer', 'analyst', 'admin'] },
  { to: '/records', label: 'Records', icon: '⊞', roles: ['viewer', 'analyst', 'admin'] },
  { to: '/analytics', label: 'Analytics', icon: '◉', roles: ['analyst', 'admin'] },
  { to: '/users', label: 'Users', icon: '⊟', roles: ['admin'] },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const allowedItems = navItems.filter((item) =>
    user ? item.roles.includes(user.role) : false
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }}
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div style={{
          padding: '24px 20px',
          borderBottom: '2px solid #222',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <div style={{
            width: 36, height: 36,
            background: 'var(--color-red)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, fontSize: '18px', color: 'white', flexShrink: 0,
          }}>
            F
          </div>
          <div>
            <p style={{ fontWeight: 900, fontSize: '15px', lineHeight: 1.2 }}>Finance</p>
            <p style={{ fontSize: '11px', color: '#999', fontWeight: 500 }}>Dashboard</p>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '16px 0' }}>
          {allowedItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 20px',
                fontSize: '13px',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? 'var(--color-white)' : '#999',
                background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                borderLeft: isActive ? '3px solid var(--color-red)' : '3px solid transparent',
                textDecoration: 'none',
                transition: 'all 0.15s ease',
                letterSpacing: '0.3px',
              })}
            >
              <span style={{ fontSize: '16px' }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User info + logout */}
        <div style={{ borderTop: '2px solid #222', padding: '16px 20px' }}>
          {user && (
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '13px', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>
                {user.name}
              </p>
              <p style={{ fontSize: '11px', color: '#999' }}>{user.email}</p>
              <p style={{ fontSize: '10px', color: 'var(--color-yellow)', fontWeight: 700, textTransform: 'uppercase', marginTop: '4px', letterSpacing: '0.5px' }}>
                {user.role}
              </p>
            </div>
          )}
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '8px 12px',
              background: 'transparent',
              border: '1.5px solid #444',
              color: '#999',
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = 'var(--color-red)';
              e.target.style.color = 'var(--color-red)';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = '#444';
              e.target.style.color = '#999';
            }}
          >
            ⬡ Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
