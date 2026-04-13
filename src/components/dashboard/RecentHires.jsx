import React from 'react';
import useEmployees from '../../hooks/useEmployees';
import { getInitials, getAvColor, fmtDate } from '../../utils/helpers';

const RecentHires = () => {
  const { stats } = useEmployees();
  const list = stats.recentHires;

  return (
    <div className="ems-card h-100">
      <div className="ems-card-hdr">
        <h6>
          <i className="bi bi-clock-history me-2 text-primary" />
          Recent Hires
        </h6>
      </div>

      <div>
        {list.length === 0 ? (
          <div className="text-center text-muted py-4" style={{ fontSize: '.85rem' }}>
            No employees yet
          </div>
        ) : (
          list.map((e, i) => {
            const name = [e.firstName, e.lastName].filter(Boolean).join(' ') || e.name || '—';
            const av   = getAvColor(name);
            return (
              <div
                key={e.id}
                className="d-flex align-items-center gap-2 px-3 py-2"
                style={{ borderBottom: i < list.length - 1 ? '1px solid #f3f4f6' : 'none' }}
              >
                <div className="emp-av" style={{ background: av.bg, color: av.tx }}>
                  {getInitials(name)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{ fontWeight: 700, fontSize: '.84rem', color: '#111827' }}
                    className="truncate"
                  >
                    {name}
                  </div>
                  <div style={{ fontSize: '.74rem', color: '#6b7280' }}>
                    {e.department} · {e.jobTitle || e.designation}
                  </div>
                </div>
                <div style={{ fontSize: '.74rem', color: '#9ca3af', whiteSpace: 'nowrap' }}>
                  {fmtDate(e.joiningDate || e.joinDate)}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RecentHires;
