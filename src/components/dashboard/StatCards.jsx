import React from 'react';
import { Row, Col } from 'react-bootstrap';
import useEmployees from '../../hooks/useEmployees';
import { fmtSalary } from '../../utils/helpers';

const StatCards = () => {
  const { stats } = useEmployees();

  const cards = [
    {
      label: 'Total Employees',
      val:   stats.total,
      icon:  'bi-people-fill',
      bg:    '#eef2ff', ic: '#4f46e5', cls: 'c-i',
      sub:   'All staff members', sc: '#4f46e5',
    },
    {
      label: 'Active',
      val:   stats.active,
      icon:  'bi-person-check-fill',
      bg:    '#d1fae5', ic: '#059669', cls: 'c-g',
      sub:   `${stats.total ? Math.round((stats.active / stats.total) * 100) : 0}% of total`,
      sc:    '#059669',
    },
    {
      label: 'On Leave',
      val:   stats.onLeave,
      icon:  'bi-calendar-check-fill',
      bg:    '#fef3c7', ic: '#d97706', cls: 'c-a',
      sub:   'Currently away', sc: '#d97706',
    },
    {
      label: 'Avg. Salary',
      val:   fmtSalary(stats.avgSalary),
      icon:  'bi-currency-rupee',
      bg:    '#fee2e2', ic: '#e11d48', cls: 'c-r',
      sub:   'Across all staff', sc: '#6b7280',
    },
  ];

  return (
    <Row className="g-3 mb-4">
      {cards.map((c) => (
        <Col key={c.label} xs={12} sm={6} xl={3}>
          <div className={`stat-card ${c.cls}`}>
            <div className="d-flex align-items-start justify-content-between">
              <div>
                <div className="stat-val">{c.val}</div>
                <div className="stat-lbl">{c.label}</div>
                <div className="stat-sub" style={{ color: c.sc }}>
                  <i className="bi bi-arrow-up-right me-1" style={{ fontSize: '.68rem' }} />
                  {c.sub}
                </div>
              </div>
              <div className="stat-icon" style={{ background: c.bg, color: c.ic }}>
                <i className={`bi ${c.icon}`} />
              </div>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
};

export default StatCards;
