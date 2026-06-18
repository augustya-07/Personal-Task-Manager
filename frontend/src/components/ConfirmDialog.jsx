const ConfirmDialog = ({ onConfirm, onCancel }) => {
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onCancel();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdrop} role="dialog" aria-modal="true" aria-labelledby="confirm-heading">
      <div className="modal confirm-modal">
        <div className="confirm-icon" style={{ fontFamily: 'serif', color: 'var(--danger)' }}>!</div>
        <div className="modal-header" style={{ flexDirection: 'column', alignItems: 'center', gap: 6, marginBottom: 20 }}>
          <h2 className="modal-title" id="confirm-heading">Delete this task?</h2>
          <p className="confirm-message">This can't be undone.</p>
        </div>
        <div className="form-actions">
          <button id="cancel-delete-btn"  className="btn-secondary" onClick={onCancel}>Cancel</button>
          <button id="confirm-delete-btn" className="btn-danger"    onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
