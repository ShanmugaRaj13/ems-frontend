import React from 'react';
import { Table, Button, Form, InputGroup, Badge } from 'react-bootstrap';
import useEmployees from '../../hooks/useEmployees';
import useAuth from '../../hooks/useAuth';
import { DEPARTMENTS, STATUSES, PAGE_SIZES } from '../../constants';
import { getInitials, getAvColor, fmtDate, fmtSalary } from '../../utils/helpers';

/* Sort icon helper */
const SI = ({ f, sf, sd }) => {
  if (sf !== f) return <i className="bi bi-arrow-down-up sort-ic" />;
  return <i className={`bi bi-arrow-${sd === 'asc' ? 'up' : 'down'} sort-ic on`} />;
};

/* Status badge */
const SBadge = ({ s }) => {
  const cls = {
    Active: 's-active', ACTIVE: 's-active',
    Inactive: 's-inactive', INACTIVE: 's-inactive',
    'On Leave': 's-leave', ON_LEAVE: 's-leave',
  }[s] || 's-inactive';
  return <span className={`s-badge ${cls}`}>{s}</span>;
};

const COLS = [
  { key: 'firstName',   label: 'Employee'   },
  { key: 'department',  label: 'Department' },
  { key: 'jobTitle',    label: 'Job Title'  },
  { key: 'joiningDate', label: 'Join Date'  },
  { key: 'salary',      label: 'Salary'     },
  { key: 'status',      label: 'Status'     },
];

const EmployeeTable = ({ onEdit, onDelete, onView }) => {
  const { isAdmin }          = useAuth();
  const emp                  = useEmployees();
  const { paged, ctrl }      = emp;

  return (
    <div className="ems-card">

      {/* ── Filter bar ── */}
      <div className="ems-card-hdr flex-wrap gap-2" style={{ padding: '1rem 1.25rem' }}>
        <div className="d-flex gap-2 flex-wrap flex-grow-1">
          {/* Search */}
          <InputGroup style={{ maxWidth: 290 }}>
            <InputGroup.Text style={{ background: '#fff', borderRight: 'none' }}>
              <i className="bi bi-search text-muted" style={{ fontSize: '.85rem' }} />
            </InputGroup.Text>
            <Form.Control
              placeholder="Search name, email, role…"
              value={ctrl.search}
              onChange={(e) => emp.setSearch(e.target.value)}
              style={{ borderLeft: 'none', fontSize: '.875rem' }}
            />
          </InputGroup>

          {/* Department filter */}
          <Form.Select
            size="sm"
            value={ctrl.deptFilter}
            onChange={(e) => emp.setDeptFilter(e.target.value)}
            style={{ width: 165, fontSize: '.875rem' }}
          >
            <option value="">All Departments</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </Form.Select>

          {/* Status filter */}
          <Form.Select
            size="sm"
            value={ctrl.statusFilter}
            onChange={(e) => emp.setStatusFilter(e.target.value)}
            style={{ width: 135, fontSize: '.875rem' }}
          >
            <option value="">All Statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </Form.Select>

          {/* Clear button */}
          {(ctrl.search || ctrl.deptFilter || ctrl.statusFilter) && (
            <Button variant="outline-secondary" size="sm" onClick={emp.clearFilters}>
              <i className="bi bi-x-circle me-1" />Clear
            </Button>
          )}
        </div>

        {/* Count badge */}
        <Badge
          bg="light" text="dark"
          className="d-flex align-items-center"
          style={{ border: '1px solid #e5e7eb', fontSize: '.8rem' }}
        >
          {paged.total} {paged.total === 1 ? 'employee' : 'employees'}
        </Badge>
      </div>

      {/* ── Table ── */}
      <div className="table-responsive">
        {paged.employees.length === 0 ? (
          <div className="empty">
            <div className="empty-ic"><i className="bi bi-people" /></div>
            <h5>No employees found</h5>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <Table className="emp-table mb-0" hover>
            <thead>
              <tr>
                <th style={{ width: 42 }}>#</th>
                {COLS.map((c) => (
                  <th key={c.key} onClick={() => emp.setSort(c.key)}>
                    {c.label} <SI f={c.key} sf={ctrl.sortField} sd={ctrl.sortDir} />
                  </th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.employees.map((e, i) => {
                const name   = [e.firstName, e.lastName].filter(Boolean).join(' ') || e.name || '—';
                const av     = getAvColor(name);
                const rowNum = (paged.page - 1) * paged.pageSize + i + 1;
                return (
                  <tr key={e.id}>
                    <td className="text-muted" style={{ fontSize: '.78rem' }}>{rowNum}</td>

                    {/* Employee cell */}
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="emp-av" style={{ background: av.bg, color: av.tx }}>
                          {getInitials(name)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '.875rem', color: '#111827' }}>{name}</div>
                          <div style={{ fontSize: '.76rem', color: '#6b7280' }}>{e.email}</div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <Badge bg="light" text="dark" style={{ fontSize: '.76rem', border: '1px solid #e5e7eb' }}>
                        {e.department || '—'}
                      </Badge>
                    </td>
                    <td style={{ fontSize: '.875rem', color: '#374151' }}>{e.jobTitle || e.designation || '—'}</td>
                    <td style={{ fontSize: '.875rem', color: '#374151' }}>{fmtDate(e.joiningDate || e.joinDate)}</td>
                    <td style={{ fontWeight: 700, fontSize: '.875rem', color: '#059669' }}>{fmtSalary(e.salary)}</td>
                    <td><SBadge s={e.status} /></td>

                    {/* Actions */}
                    <td>
                      <div className="d-flex gap-1">
                        <Button
                          variant="outline-secondary" size="sm"
                          title="View details"
                          onClick={() => onView && onView(e)}
                          style={{ padding: '.25rem .5rem' }}
                        >
                          <i className="bi bi-eye" />
                        </Button>
                        {isAdmin && (
                          <>
                            <Button
                              variant="outline-primary" size="sm"
                              title="Edit"
                              onClick={() => onEdit(e)}
                              style={{ padding: '.25rem .5rem' }}
                            >
                              <i className="bi bi-pencil" />
                            </Button>
                            <Button
                              variant="outline-danger" size="sm"
                              title="Delete"
                              onClick={() => onDelete(e)}
                              style={{ padding: '.25rem .5rem' }}
                            >
                              <i className="bi bi-trash" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </div>

      {/* ── Pagination ── */}
      {paged.total > 0 && (
        <div
          className="d-flex align-items-center justify-content-between flex-wrap gap-2 px-3 py-2"
          style={{ borderTop: '1px solid #f3f4f6' }}
        >
          {/* Rows per page */}
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted" style={{ fontSize: '.78rem' }}>Rows per page:</span>
            <Form.Select
              size="sm"
              value={paged.pageSize}
              onChange={(e) => emp.setPageSize(Number(e.target.value))}
              style={{ width: 68, fontSize: '.78rem' }}
            >
              {PAGE_SIZES.map((n) => <option key={n} value={n}>{n}</option>)}
            </Form.Select>
          </div>

          {/* Page controls */}
          <div className="d-flex align-items-center gap-1">
            <span className="text-muted me-1" style={{ fontSize: '.78rem' }}>
              Page {paged.page} of {paged.totalPages}
            </span>
            {[
              ['bi-chevron-bar-left',  1],
              ['bi-chevron-left',      paged.page - 1],
              ['bi-chevron-right',     paged.page + 1],
              ['bi-chevron-bar-right', paged.totalPages],
            ].map(([ic, p]) => (
              <Button
                key={ic}
                variant="outline-secondary" size="sm"
                disabled={p < 1 || p > paged.totalPages || p === paged.page}
                onClick={() => emp.setPage(p)}
                style={{ padding: '.25rem .45rem' }}
              >
                <i className={`bi ${ic}`} />
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeTable;
