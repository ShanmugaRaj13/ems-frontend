import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Container, Card, Form, Button, Alert, Row, Col, InputGroup,
} from 'react-bootstrap';
import {
  loginUser, selectAuthStatus, selectAuthError,
  selectIsLoggedIn, clearAuthError,
} from '../store/slices/authSlice';

const LoginPage = () => {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const location   = useLocation();
  const status     = useSelector(selectAuthStatus);
  const apiError   = useSelector(selectAuthError);
  const isLoggedIn = useSelector(selectIsLoggedIn);   // ← watch token in Redux state

  const from = location.state?.from?.pathname || '/dashboard';
  const [showPwd, setShowPwd] = useState(false);

  // ── Redirect as soon as the store has a valid token ──────────
  // This useEffect fires every time isLoggedIn changes. After
  // loginUser.fulfilled sets state.token, isLoggedIn becomes true
  // and we navigate immediately — regardless of async timing.
  useEffect(() => {
    if (isLoggedIn) {
      navigate(from, { replace: true });
    }
  }, [isLoggedIn, navigate, from]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { email: '', password: '' }, mode: 'onTouched' });

  const onSubmit = (data) => {
    // Simply dispatch — the useEffect above handles the redirect
    dispatch(loginUser(data));
  };

  const isLoading = status === 'loading';

  return (
    <div className="login-wrap">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={7} lg={5} xl={4}>

            {/* Brand mark */}
            <div className="text-center mb-4">
              <div style={{
                width: 58, height: 58, borderRadius: 16,
                background: 'rgba(255,255,255,.13)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1rem',
              }}>
                <i className="bi bi-building text-white" style={{ fontSize: '1.6rem' }} />
              </div>
              <h4 className="text-white fw-800 mb-1">EMS Pro</h4>
              <p style={{ color: 'rgba(255,255,255,.5)', fontSize: '.875rem' }}>
                HR Management System
              </p>
            </div>

            <Card className="login-card">
              <Card.Body style={{ padding: '2rem' }}>
                <h5 className="fw-800 mb-1" style={{ color: '#111827' }}>Sign in</h5>
                <p className="text-muted mb-4" style={{ fontSize: '.875rem' }}>
                  Use the credentials provided by your HR administrator.
                </p>

                {/* API / auth errors */}
                {apiError && (
                  <Alert
                    variant="danger"
                    style={{ fontSize: '.84rem', borderRadius: 9 }}
                    onClose={() => dispatch(clearAuthError())}
                    dismissible
                  >
                    <i className="bi bi-exclamation-triangle-fill me-2" />
                    {apiError}
                  </Alert>
                )}

                <Form noValidate onSubmit={handleSubmit(onSubmit)}>

                  {/* Email */}
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold" style={{ fontSize: '.875rem' }}>
                      Email Address
                    </Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="you@company.com"
                      isInvalid={!!errors.email}
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Enter a valid email address',
                        },
                      })}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.email?.message}
                    </Form.Control.Feedback>
                  </Form.Group>

                  {/* Password */}
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold" style={{ fontSize: '.875rem' }}>
                      Password
                    </Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={showPwd ? 'text' : 'password'}
                        placeholder="Your password"
                        isInvalid={!!errors.password}
                        {...register('password', {
                          required: 'Password is required',
                          minLength: { value: 6, message: 'Min 6 characters' },
                        })}
                      />
                      <Button
                        variant="outline-secondary" type="button"
                        onClick={() => setShowPwd((p) => !p)}
                        tabIndex={-1}
                      >
                        <i className={`bi ${showPwd ? 'bi-eye-slash' : 'bi-eye'}`} />
                      </Button>
                      <Form.Control.Feedback type="invalid">
                        {errors.password?.message}
                      </Form.Control.Feedback>
                    </InputGroup>
                  </Form.Group>

                  <Button
                    variant="primary" type="submit"
                    className="w-100" disabled={isLoading}
                    style={{ padding: '.65rem', fontWeight: 700, fontSize: '.95rem' }}
                  >
                    {isLoading
                      ? <><span className="spinner-border spinner-border-sm me-2" />Signing in…</>
                      : <><i className="bi bi-box-arrow-in-right me-2" />Sign In</>
                    }
                  </Button>
                </Form>

                {/* Help note */}
                <div className="mt-4 p-3"
                  style={{ background: '#f8f9fa', borderRadius: 10, border: '1px solid #e9ecef' }}>
                  <p className="mb-1 fw-semibold" style={{ fontSize: '.78rem', color: '#374151' }}>
                    <i className="bi bi-info-circle-fill me-1 text-primary" />
                    How to get access
                  </p>
                  <p className="mb-0" style={{ fontSize: '.78rem', color: '#6b7280', lineHeight: 1.7 }}>
                    Your login credentials are created by your <strong>HR Administrator</strong> when
                    your employee profile is set up. Contact HR if you haven't received them or
                    need a password reset.
                  </p>
                </div>

              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginPage;
