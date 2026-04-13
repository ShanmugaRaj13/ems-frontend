import React from 'react';
import { useLocation } from 'react-router-dom';
import { Badge } from 'react-bootstrap';
import useAuth from '../../hooks/useAuth';

const TITLES = {
  '/dashboard': 'Dashboard',
  '/employees': 'Employees',
};

const Navbar = () => {
  const { user } = useAuth();
  const loc      = useLocation();
  const title    = TITLES[loc.pathname] || 'EMS Pro';

  return (
    <header className="topbar">
      <div>
        <h6 className="mb-0 fw-800">{title}</h6>
        <small className="text-muted" style={{ fontSize: '.74rem' }}>
          {new Date().toLocaleDateString('en-IN', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
          })}
        </small>
      </div>
      <div className="d-flex align-items-center gap-2">
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: '#eef2ff', color: '#4f46e5',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: '.8rem',
        }}>
          {user?.name?.charAt(0)?.toUpperCase() || '?'}
        </div>
        <div className="d-none d-md-block">
          <div style={{ fontSize: '.83rem', fontWeight: 700, color: '#111827', lineHeight: 1.2 }}>
            {user?.name || user?.email}
          </div>
          <Badge
            bg={user?.role === 'ADMIN' || user?.role === 'admin' ? 'primary' : 'secondary'}
            style={{ fontSize: '.65rem' }}
          >
            {user?.role || 'user'}
          </Badge>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
