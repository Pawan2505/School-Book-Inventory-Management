const ConfirmModal = ({ message, onConfirm }) => {
  return (
    <div className="alert alert-warning d-flex justify-content-between">
      <span>{message}</span>
      <button className="btn btn-danger btn-sm" onClick={onConfirm}>
        Confirm
      </button>
    </div>
  );
};

export default ConfirmModal;
