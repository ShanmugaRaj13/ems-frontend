import React from 'react';
import { NavLink } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

const NAV = [
  { to: '/dashboard', icon: 'bi-speedometer2',  label: 'Dashboard' },
  { to: '/employees', icon: 'bi-people-fill',   label: 'Employees' },
];

const Sidebar = () => {
  const { user, isAdmin, logout } = useAuth();

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sb-brand">
        <div className="sb-logo">
          <i className="bi bi-building text-white" style={{ fontSize: '1.1rem' }} />
        </div>
        <div>
          <h6>EMS Pro</h6>
          <small>HR Management</small>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sb-nav">
        <div className="sb-section">Main Menu</div>
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            className={({ isActive }) => `sb-link${isActive ? ' active' : ''}`}
          >
            <i className={`bi ${n.icon}`} />
            {n.label}
          </NavLink>
        ))}

        {isAdmin && (
          <>
            <div className="sb-section mt-2">Admin</div>
            <NavLink
              to="/employees"
              className={({ isActive }) => `sb-link${isActive ? ' active' : ''}`}
            >
              <i className="bi bi-person-plus-fill" />
              Manage Staff
            </NavLink>
          </>
        )}
      </nav>

      {/* User footer */}
      <div className="sb-footer">
        <div className="sb-user">
          <div className="sb-av">
            {user?.name?.charAt(0)?.toUpperCase() || '?'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <span>{user?.name || user?.email || 'User'}</span>
            <small>{user?.role || 'user'}</small>
          </div>
        </div>
        <button className="sb-link w-100 mt-1" onClick={logout}>
          <i className="bi bi-box-arrow-right" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
