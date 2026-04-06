import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Mobile hamburger */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="btn btn-ghost btn-sm"
              style={{
                display: 'none',
                padding: '6px 10px',
                fontSize: '18px',
                border: 'none',
                minHeight: 'unset',
              }}
              aria-label="Open menu"
              id="mobile-menu-btn"
            >
              ☰
            </button>
            <h2 style={{ fontSize: 'var(--text-base)', fontWeight: 700 }}>
              Finance Dashboard
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              fontSize: 'var(--text-sm)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <div style={{
                width: 28, height: 28,
                background: 'var(--color-black)',
                color: 'var(--color-white)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: '12px',
              }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <span style={{ fontWeight: 600, fontSize: '13px' }}>{user?.name}</span>
            </div>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          #mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
