import React, { useState, useEffect } from "react";

const ProveedorModal = ({ show, onClose, onSave, saving, serverError }) => {
  const [nombre, setNombre] = useState("");
  const [razonSocial, setRazonSocial] = useState("");
  const [direccion, setDireccion] = useState("");
  const [localError, setLocalError] = useState("");

    useEffect(() => {
    if (show) {
        setNombre("");
        setRazonSocial("");
        setDireccion("");
        setLocalError("");
    }
    }, [show]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre.trim()) {
      setLocalError("El nombre es obligatorio.");
      return;
    }

    setLocalError("");
    onSave &&
      onSave({
        nombre: nombre.trim(),
        razonSocial: razonSocial.trim(),
        direccion: direccion.trim(),
      });
  };

  if (!show) return null;

  return (
    <>
      {/* Modal */}
      <div className="modal fade show d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                <i className="fa-solid fa-user-plus me-2"></i>
                Nuevo proveedor
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                disabled={saving}
              ></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {localError && (
                  <div className="alert alert-warning py-2">
                    {localError}
                  </div>
                )}

                {serverError && (
                  <div className="alert alert-danger py-2">
                    {serverError}
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    disabled={saving}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Razón social</label>
                  <input
                    type="text"
                    className="form-control"
                    value={razonSocial}
                    onChange={(e) => setRazonSocial(e.target.value)}
                    disabled={saving}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Dirección</label>
                  <input
                    type="text"
                    className="form-control"
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    disabled={saving}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClose}
                  disabled={saving}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn btn-primary d-flex align-items-center"
                  disabled={saving}
                >
                  {saving && (
                    <span className="spinner-border spinner-border-sm me-2" />
                  )}
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      <div className="modal-backdrop fade show"></div>
    </>
  );
};

export default ProveedorModal;
