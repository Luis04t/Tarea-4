import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

interface MenuItem {
  name: string;
  path: string;
  icon: string;
}

export const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems: MenuItem[] = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊' },
    { name: 'Productos', path: '/productos', icon: '📦' },
    { name: 'Suplidores', path: '/suplidores', icon: '🏢' },
    { name: 'Compras', path: '/compras', icon: '🛒' },
    { name: 'Ventas', path: '/ventas', icon: '💰' },
    { name: 'Inventario', path: '/inventario', icon: '📋' },
    { name: 'Análisis', path: '/analisis', icon: '📈' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? '280px' : '80px',
        backgroundColor: 'white',
        borderRight: '2px solid #f3f4f6',
        transition: 'width 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}>
        {/* Sidebar header */}
        <div style={{
          padding: '1rem',
          borderBottom: '2px solid #f3f4f6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '80px'
        }}>
          {sidebarOpen && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#ff8c42',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                📊
              </div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }}>SIGID</h2>
                <p style={{ fontSize: '0.75rem', margin: 0, color: '#666' }}>Sistema de Gestión</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              border: 'none',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#f3f4f6'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Sidebar menu */}
        <nav style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
          {menuItems.map(item => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.875rem 1rem',
                marginBottom: '0.5rem',
                borderRadius: '8px',
                border: 'none',
                borderLeft: isActive(item.path) ? '4px solid #ff8c42' : '4px solid transparent',
                backgroundColor: isActive(item.path) ? '#fff5f0' : 'transparent',
                fontSize: '1rem',
                fontWeight: isActive(item.path) ? 600 : 500,
                color: isActive(item.path) ? '#ff8c42' : '#666',
                textAlign: 'left',
                cursor: 'pointer',
                transition: '0.2s'
              }}
              onMouseOver={e => { if(!isActive(item.path)) e.currentTarget.style.backgroundColor = '#f9fafb'; }}
              onMouseOut={e => { if(!isActive(item.path)) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <span style={{ fontSize: '1.5rem', minWidth: '24px' }}>{item.icon}</span>
              {sidebarOpen && <span style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* Sidebar footer */}
        {sidebarOpen && (
          <div style={{ padding: '1rem', borderTop: '2px solid #f3f4f6', fontSize: '0.75rem', color: '#999', textAlign: 'center' }}>
            SIGID v1.0.0
          </div>
        )}
      </div>

      {/* Main area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar */}
        <div style={{
          backgroundColor: 'white',
          borderBottom: '2px solid #f3f4f6',
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '80px'
        }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'black', margin: 0 }}>
            {menuItems.find(i => i.path === location.pathname)?.name || 'SIGID'}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#ff8c42',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold'
            }}>U</div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ flex: 1, overflow: 'auto', backgroundColor: 'white' }}>
          <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};
