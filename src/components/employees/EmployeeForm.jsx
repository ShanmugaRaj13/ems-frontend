import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Modal, Button, Row, Col, Form, Alert, InputGroup } from 'react-bootstrap';
import { DEPARTMENTS, JOB_TITLES, STATUSES } from '../../constants';

/**
 * EmployeeForm
 * ─────────────────────────────────────────────────────────────
 * ADD mode  → shows "Account Credentials" section so the admin
 *             can set the employee's login email + temp password.
 *             onSubmit receives { ...employeeFields, accountEmail, password }
 *
 * EDIT mode → credentials section is hidden (password resets are
 *             done separately; we never re-send the password).
 *
 * Uses React Hook Form for all validation.
 */
const EmployeeForm = ({
  show, onHide, onSubmit,
  defaults = {}, isEdit = false, loading = false,
}) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({ defaultValues: defaults, mode: 'onTouched' });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm,  setShowConfirm]  = useState(false);

  // Re-populate whenever the modal opens (handles both Add and Edit)
  useEffect(() => {
    if (show) {
      reset(defaults);
      setShowPassword(false);
      setShowConfirm(false);
    }
  }, [show]); // eslint-disable-line react-hooks/exhaustive-deps

  const passwordValue = watch('password');

  const submit = (d) => {
    onSubmit({ ...d, salary: Number(d.salary) });
  };

  // ── Reusable field wrapper ────────────────────────────────
  const Field = ({ label, name, type = 'text', rules, placeholder, children, optional = false }) => (
    <Form.Group>
      <Form.Label className="fw-semibold" style={{ fontSize: '.84rem' }}>
        {label}{!optional && <span className="text-danger ms-1">*</span>}
      </Form.Label>
      {children
        ? React.cloneElement(children, { isInvalid: !!errors[name], ...register(name, rules) })
        : (
          <Form.Control
            type={type}
            placeholder={placeholder}
            isInvalid={!!errors[name]}
            {...register(name, rules)}
          />
        )
      }
      <Form.Control.Feedback type="invalid">{errors[name]?.message}</Form.Control.Feedback>
    </Form.Group>
  );

  return (
    <Modal show={show} onHide={onHide} size="lg" centered backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title style={{ fontSize: '1rem', fontWeight: 700 }}>
          <i className={`bi ${isEdit ? 'bi-pencil-square' : 'bi-person-plus-fill'} me-2 text-primary`} />
          {isEdit ? 'Edit Employee' : 'Add New Employee'}
        </Modal.Title>
      </Modal.Header>

      <Form noValidate onSubmit={handleSubmit(submit)}>
        <Modal.Body>

          {/* ── Account credentials (ADD only) ───────────────── */}
          {!isEdit && (
            <>
              <div className="form-section">
                <i className="bi bi-shield-lock-fill me-2" />
                Login Account Credentials
              </div>

              <Alert variant="info" style={{ fontSize: '.82rem', borderRadius: 10, padding: '.75rem 1rem' }}>
                <i className="bi bi-info-circle-fill me-2" />
                These credentials will be used by the employee to log into EMS Pro.
                Share them securely — advise the employee to change their password after first login.
              </Alert>

              <Row className="g-3 mb-1">
                <Col md={6}>
                  <Field
                    label="Login Email (Username)"
                    name="accountEmail"
                    type="email"
                    placeholder="employee@company.com"
                    rules={{
                      required: 'Login email is required',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                    }}
                  />
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="fw-semibold" style={{ fontSize: '.84rem' }}>
                      Temporary Password <span className="text-danger">*</span>
                    </Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Min 6 characters"
                        isInvalid={!!errors.password}
                        {...register('password', {
                          required: 'Password is required',
                          minLength: { value: 6, message: 'Min 6 characters' },
                        })}
                      />
                      <Button
                        variant="outline-secondary"
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        tabIndex={-1}
                      >
                        <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} />
                      </Button>
                      <Form.Control.Feedback type="invalid">{errors.password?.message}</Form.Control.Feedback>
                    </InputGroup>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="fw-semibold" style={{ fontSize: '.84rem' }}>
                      Confirm Password <span className="text-danger">*</span>
                    </Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={showConfirm ? 'text' : 'password'}
                        placeholder="Repeat the password"
                        isInvalid={!!errors.confirmPassword}
                        {...register('confirmPassword', {
                          required: 'Please confirm the password',
                          validate: (v) => v === passwordValue || 'Passwords do not match',
                        })}
                      />
                      <Button
                        variant="outline-secondary"
                        type="button"
                        onClick={() => setShowConfirm((p) => !p)}
                        tabIndex={-1}
                      >
                        <i className={`bi ${showConfirm ? 'bi-eye-slash' : 'bi-eye'}`} />
                      </Button>
                      <Form.Control.Feedback type="invalid">{errors.confirmPassword?.message}</Form.Control.Feedback>
                    </InputGroup>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Field
                    label="Role"
                    name="role"
                    rules={{ required: 'Role is required' }}
                  >
                    <Form.Select>
                      <option value="">Select role…</option>
                      <option value="USER">User (Employee)</option>
                      <option value="ADMIN">Admin (HR / Manager)</option>
                    </Form.Select>
                  </Field>
                </Col>
              </Row>
            </>
          )}

          {/* ── Personal information ─────────────────────────── */}
          <div className="form-section">
            <i className="bi bi-person-fill me-2" />
            Personal Information
          </div>
          <Row className="g-3">
            <Col md={6}>
              <Field
                label="First Name" name="firstName"
                rules={{
                  required: 'First name is required',
                  minLength: { value: 2, message: 'Min 2 characters' },
                  pattern: { value: /^[a-zA-Z\s]+$/, message: 'Letters only' },
                }}
                placeholder="e.g. Aarav"
              />
            </Col>
            <Col md={6}>
              <Field
                label="Last Name" name="lastName"
                rules={{
                  required: 'Last name is required',
                  pattern: { value: /^[a-zA-Z\s]+$/, message: 'Letters only' },
                }}
                placeholder="e.g. Sharma"
              />
            </Col>
            <Col md={6}>
              <Field
                label="Personal Email" name="email" type="email"
                rules={{
                  required: 'Email is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                }}
                placeholder="personal@gmail.com"
              />
            </Col>
            <Col md={6}>
              <Field
                label="Phone" name="phone"
                rules={{
                  required: 'Phone is required',
                  pattern: { value: /^[6-9]\d{9}$/, message: '10-digit Indian mobile' },
                }}
                placeholder="10-digit mobile number"
              />
            </Col>
          </Row>

          {/* ── Job details ──────────────────────────────────── */}
          <div className="form-section">
            <i className="bi bi-briefcase-fill me-2" />
            Job Details
          </div>
          <Row className="g-3">
            <Col md={6}>
              <Field label="Department" name="department" rules={{ required: 'Department is required' }}>
                <Form.Select>
                  <option value="">Select department…</option>
                  {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </Form.Select>
              </Field>
            </Col>
            <Col md={6}>
              <Field label="Job Title" name="jobTitle" rules={{ required: 'Job title is required' }}>
                <Form.Select>
                  <option value="">Select job title…</option>
                  {JOB_TITLES.map((t) => <option key={t} value={t}>{t}</option>)}
                </Form.Select>
              </Field>
            </Col>
            <Col md={6}>
              <Field
                label="Salary (₹)" name="salary" type="number"
                rules={{
                  required: 'Salary is required',
                  min: { value: 10000, message: 'Min ₹10,000' },
                  max: { value: 10000000, message: 'Max ₹1 Cr' },
                }}
                placeholder="e.g. 75000"
              />
            </Col>
            <Col md={6}>
              <Field
                label="Joining Date" name="joiningDate" type="date"
                rules={{
                  required: 'Join date is required',
                  validate: (v) => new Date(v) <= new Date() || 'Cannot be a future date',
                }}
              />
            </Col>
            <Col md={6}>
              <Field label="Status" name="status" rules={{ required: 'Status is required' }}>
                <Form.Select>
                  <option value="">Select status…</option>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </Form.Select>
              </Field>
            </Col>
          </Row>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" type="button" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading
              ? <><span className="spinner-border spinner-border-sm me-2" />Saving…</>
              : <><i className={`bi ${isEdit ? 'bi-check-lg' : 'bi-person-plus-fill'} me-1`} />
                {isEdit ? 'Save Changes' : 'Add Employee & Create Account'}</>
            }
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default EmployeeForm;
