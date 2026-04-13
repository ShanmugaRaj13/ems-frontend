import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Button, Spinner, Alert } from 'react-bootstrap';
import useEmployees from '../hooks/useEmployees';
import StatCards   from '../components/dashboard/StatCards';
import DeptChart   from '../components/dashboard/DeptChart';
import RecentHires from '../components/dashboard/RecentHires';

const DashboardPage = () => {
  const navigate         = useNavigate();
  const { status, error, load } = useEmployees();

  // Fetch employees once on mount (if not already loaded)
  useEffect(() => {
    if (status === 'idle') load();
  }, [status, load]);

  if (status === 'loading') {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: 320 }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="text-muted mt-3" style={{ fontSize: '.875rem' }}>Loading dashboard…</p>
        </div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <Alert variant="danger" style={{ borderRadius: 12 }}>
        <i className="bi bi-exclamation-triangle-fill me-2" />
        {error || 'Failed to load data. Please check your connection.'}
        <Button variant="link" size="sm" className="ms-2 p-0" onClick={load}>
          Retry
        </Button>
      </Alert>
    );
  }

  return (
    <div>
      {/* Page header */}
      <div className="page-hdr d-flex align-items-start justify-content-between flex-wrap gap-2">
        <div>
          <h4>Dashboard</h4>
          <p>Welcome back! Here's what's happening with your team.</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/employees')} style={{ fontWeight: 700 }}>
          <i className="bi bi-people-fill me-2" />
          View Employees
        </Button>
      </div>

      {/* Stats */}
      <StatCards />

      {/* Charts + Recent hires */}
      <Row className="g-3">
        <Col xs={12} lg={7}>
          <DeptChart />
        </Col>
        <Col xs={12} lg={5}>
          <RecentHires />
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;
