import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const ConfirmModal = ({
  show, onHide, onConfirm,
  title = 'Confirm', message = 'Are you sure?',
  label = 'Confirm', variant = 'danger', loading = false,
}) => (
  <Modal show={show} onHide={onHide} centered>
    <Modal.Header closeButton>
      <Modal.Title style={{ fontSize: '1rem', fontWeight: 700 }}>
        <i className={`bi ${variant === 'danger' ? 'bi-exclamation-triangle-fill text-danger' : 'bi-question-circle-fill text-primary'} me-2`} />
        {title}
      </Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <p className="mb-0 text-secondary" style={{ fontSize: '.9rem' }}>{message}</p>
    </Modal.Body>
    <Modal.Footer>
      <Button variant="light" onClick={onHide} disabled={loading}>Cancel</Button>
      <Button variant={variant} onClick={onConfirm} disabled={loading}>
        {loading
          ? <><span className="spinner-border spinner-border-sm me-2" />Processing…</>
          : label}
      </Button>
    </Modal.Footer>
  </Modal>
);

export default ConfirmModal;
