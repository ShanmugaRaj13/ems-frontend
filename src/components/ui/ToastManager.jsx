import React from 'react';
import { ToastContainer, Toast } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { selectNotifs, removeNotif } from '../../store/slices/notificationsSlice';

const CFG = {
  success: { icon: 'bi-check-circle-fill', bg:'#d1fae5', color:'#065f46', label:'Success' },
  error:   { icon: 'bi-x-circle-fill',     bg:'#fee2e2', color:'#7f1d1d', label:'Error'   },
  warning: { icon: 'bi-exclamation-triangle-fill', bg:'#fef3c7', color:'#78350f', label:'Warning' },
  info:    { icon: 'bi-info-circle-fill',   bg:'#e0f2fe', color:'#0c4a6e', label:'Info'    },
};

const ToastManager = () => {
  const dispatch = useDispatch();
  const items    = useSelector(selectNotifs);

  return (
    <ToastContainer position="bottom-end" className="p-3" style={{ zIndex: 9999 }}>
      {items.map((n) => {
        const c = CFG[n.type] || CFG.info;
        return (
          <Toast
            key={n.id}
            className="toast-item"
            autohide delay={4200}
            onClose={() => dispatch(removeNotif(n.id))}
            style={{ background: c.bg, border: 'none' }}
          >
            <Toast.Header style={{ background: c.bg, border: 'none' }} closeVariant="white">
              <i className={`bi ${c.icon} me-2`} style={{ color: c.color }} />
              <strong className="me-auto" style={{ color: c.color, fontSize: '.84rem' }}>{c.label}</strong>
            </Toast.Header>
            <Toast.Body style={{ color: c.color, fontWeight: 500, fontSize: '.84rem', paddingTop: 0 }}>
              {n.message}
            </Toast.Body>
          </Toast>
        );
      })}
    </ToastContainer>
  );
};

export default ToastManager;
