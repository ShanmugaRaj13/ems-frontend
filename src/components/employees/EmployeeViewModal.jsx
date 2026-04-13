import React from 'react';
import { Modal, Button, Badge } from 'react-bootstrap';
import { getInitials, getAvColor, fmtDate, fmtSalary } from '../../utils/helpers';

const InfoRow = ({ icon, label, val }) => (
  <div className="d-flex gap-2 py-2" style={{ borderBottom: '1px solid #f9fafb' }}>
    <i className={`bi ${icon} mt-1`} style={{ color: '#9ca3af', fontSize: '.875rem', width: 16 }} />
    <div>
      <div style={{ fontSize: '.69rem', color: '#9ca3af', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em' }}>
        {label}
      </div>
      <div style={{ fontSize: '.875rem', color: '#111827', fontWeight: 500 }}>{val || '—'}</div>
    </div>
  </div>
);

const EmployeeViewModal = ({ show, employee: e, onHide, onEdit, isAdmin }) => {
  if (!e) return null;

  const name = [e.firstName, e.lastName].filter(Boolean).join(' ') || e.name || 'Employee';
  const av   = getAvColor(name);
  const sc   = {
    Active: 'success', ACTIVE: 'success',
    Inactive: 'secondary', INACTIVE: 'secondary',
    'On Leave': 'warning', ON_LEAVE: 'warning',
  }[e.status] || 'secondary';

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title style={{ fontSize: '1rem', fontWeight: 700 }}>
          <i className="bi bi-person-badge-fill me-2 text-primary" />
          Employee Profile
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* Avatar + name hero */}
        <div className="text-center mb-4">
          <div className="av-lg mx-auto mb-2" style={{ background: av.bg, color: av.tx }}>
            {getInitials(name)}
          </div>
          <h5 className="fw-bold mb-1" style={{ color: '#111827' }}>{name}</h5>
          <p className="text-muted mb-2" style={{ fontSize: '.875rem' }}>
            {e.jobTitle || e.designation}
          </p>
          <Badge bg={sc}>{e.status}</Badge>
        </div>

        {/* Detail rows */}
        <InfoRow icon="bi-envelope-fill"  label="Email"      val={e.email} />
        <InfoRow icon="bi-telephone-fill" label="Phone"      val={e.phone} />
        <InfoRow icon="bi-building"       label="Department" val={e.department} />
        <InfoRow icon="bi-briefcase-fill" label="Job Title"  val={e.jobTitle || e.designation} />
        <InfoRow icon="bi-calendar3"      label="Join Date"  val={fmtDate(e.joiningDate || e.joinDate)} />
        <InfoRow icon="bi-currency-rupee" label="Salary"     val={fmtSalary(e.salary)} />
        <InfoRow icon="bi-shield-check"   label="Role"       val={e.role} />
      </Modal.Body>

      <Modal.Footer>
        <Button variant="light" onClick={onHide}>Close</Button>
        {isAdmin && (
          <Button variant="primary" onClick={() => onEdit(e)}>
            <i className="bi bi-pencil me-1" />Edit Employee
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default EmployeeViewModal;
