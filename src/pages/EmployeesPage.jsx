import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Button, Spinner, Alert } from 'react-bootstrap';
import useEmployees from '../hooks/useEmployees';
import useAuth      from '../hooks/useAuth';
import { addEmployee, updateEmployee, deleteEmployee } from '../store/slices/employeesSlice';
import { toast } from '../store/slices/notificationsSlice';
import { registerApi } from '../services/authService';
import EmployeeTable     from '../components/employees/EmployeeTable';
import EmployeeForm      from '../components/employees/EmployeeForm';
import EmployeeViewModal from '../components/employees/EmployeeViewModal';
import ConfirmModal      from '../components/ui/ConfirmModal';

const EmployeesPage = () => {
  const dispatch = useDispatch();
  const { isAdmin }              = useAuth();
  const { status, error, load }  = useEmployees();

  const [form,      setForm]     = useState({ show: false, emp: null });
  const [viewModal, setView]     = useState({ show: false, emp: null });
  const [confirm,   setConfirm]  = useState({ show: false, emp: null });
  const [saving,    setSaving]   = useState(false);
  const [deleting,  setDeleting] = useState(false);

  useEffect(() => {
    if (status === 'idle') load();
  }, [status, load]);

  /* ── Add: register account first, then create employee record ── */
  const handleSubmit = async (data) => {
    setSaving(true);
    try {
      if (form.emp) {
        // ── EDIT: just update the employee record ──────────────
        const { accountEmail, password, confirmPassword, role, ...employeeData } = data;
        const r = await dispatch(updateEmployee({ id: form.emp.id, payload: employeeData }));
        if (!r.error) {
          setForm({ show: false, emp: null });
        } else {
          dispatch(toast(r.payload || 'Update failed', 'error'));
        }

      } else {
        // ── ADD: Step 1 — register the user account ────────────
        const { accountEmail, password, confirmPassword, role, ...employeeData } = data;

        try {
          await registerApi({
            name:     `${data.firstName} ${data.lastName}`.trim(),
            email:    accountEmail,
            password: password,
            role:     role || 'USER',
          });
        } catch (regErr) {
          // If register fails, stop and show the error
          const msg = regErr.response?.data?.message || regErr.response?.data?.error || 'Failed to create login account. Email may already be registered.';
          dispatch(toast(msg, 'error'));
          setSaving(false);
          return;
        }

        // ── ADD: Step 2 — create the employee record ───────────
        const r = await dispatch(addEmployee({
          ...employeeData,
          loginEmail: accountEmail, // link the login account to the employee record
          role,
        }));

        if (!r.error) {
          setForm({ show: false, emp: null });
          dispatch(toast(`Account created! ${data.firstName} can now log in with ${accountEmail}`, 'success'));
        } else {
          dispatch(toast(r.payload || 'Employee record creation failed', 'error'));
        }
      }
    } finally {
      setSaving(false);
    }
  };

  /* ── Delete ── */
  const handleDelete = async () => {
    setDeleting(true);
    try {
      const name = [confirm.emp?.firstName, confirm.emp?.lastName]
        .filter(Boolean).join(' ') || confirm.emp?.name;
      const r = await dispatch(deleteEmployee({ id: confirm.emp.id, name }));
      if (!r.error) setConfirm({ show: false, emp: null });
      else dispatch(toast(r.payload || 'Delete failed', 'error'));
    } finally {
      setDeleting(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: 320 }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="text-muted mt-3" style={{ fontSize: '.875rem' }}>Loading employees…</p>
        </div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <Alert variant="danger" style={{ borderRadius: 12 }}>
        <i className="bi bi-exclamation-triangle-fill me-2" />
        {error || 'Failed to load employees.'}
        <Button variant="link" size="sm" className="ms-2 p-0" onClick={load}>Retry</Button>
      </Alert>
    );
  }

  return (
    <div>
      <div className="page-hdr d-flex align-items-start justify-content-between flex-wrap gap-2">
        <div>
          <h4>Employees</h4>
          <p>Manage your team members, roles, and departments.</p>
        </div>
        {isAdmin && (
          <Button
            variant="primary"
            onClick={() => setForm({ show: true, emp: null })}
            style={{ fontWeight: 700 }}
          >
            <i className="bi bi-plus-lg me-2" />
            Add Employee
          </Button>
        )}
      </div>

      <EmployeeTable
        onEdit={(e)   => setForm({ show: true, emp: e })}
        onDelete={(e) => setConfirm({ show: true, emp: e })}
        onView={(e)   => setView({ show: true, emp: e })}
      />

      <EmployeeForm
        show={form.show}
        onHide={() => setForm({ show: false, emp: null })}
        onSubmit={handleSubmit}
        defaults={form.emp || {}}
        isEdit={!!form.emp}
        loading={saving}
      />

      <EmployeeViewModal
        show={viewModal.show}
        employee={viewModal.emp}
        onHide={() => setView({ show: false, emp: null })}
        onEdit={(e) => {
          setView({ show: false, emp: null });
          setForm({ show: true, emp: e });
        }}
        isAdmin={isAdmin}
      />

      <ConfirmModal
        show={confirm.show}
        onHide={() => setConfirm({ show: false, emp: null })}
        onConfirm={handleDelete}
        title="Delete Employee"
        message={`Remove ${
          [confirm.emp?.firstName, confirm.emp?.lastName].filter(Boolean).join(' ')
          || confirm.emp?.name || 'this employee'
        }? This cannot be undone.`}
        label="Yes, Delete"
        variant="danger"
        loading={deleting}
      />
    </div>
  );
};

export default EmployeesPage;
