import React, { useEffect, useState, useCallback } from "react";
import ProveedoresTable from "../../components/proveedoresTable/proveedoresTable";
import ProveedorModal from "../../components/proveedorModal/proveedorModal";
import {
  fetchProveedores,
  deleteProveedor,
  createProveedor,
} from "../../services/proveedoresService";

const PAGE_SIZE = 10;

const ProveedoresPage = () => {
  const [proveedores, setProveedores] = useState([]);
  const [page, setPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorAlta, setErrorAlta] = useState("");

  const hasMore = proveedores.length < totalElements;

  useEffect(() => {
    const loadInitial = async () => {
      try {
        setLoadingInitial(true);
        const { items, totalElements } = await fetchProveedores(0, PAGE_SIZE);

        setProveedores(items || []);
        setTotalElements(totalElements ?? 0);
        setPage(1);
      } catch (e) {
        console.error(e);
        setError("No se pudieron cargar los proveedores.");
      } finally {
        setLoadingInitial(false);
      }
    };

    loadInitial();
  }, []);

  const handleLoadMore = useCallback(
    async () => {
      if (!hasMore || loadingMore) return;

      try {
        setLoadingMore(true);
        const { items } = await fetchProveedores(page, PAGE_SIZE);

        setProveedores((prev) => [...prev, ...(items || [])]);
        setPage((prev) => prev + 1);
      } catch (e) {
        console.error(e);
        setError("Error al cargar más proveedores.");
      } finally {
        setLoadingMore(false);
      }
    },
    [hasMore, loadingMore, page]
  );

  const handleRemoveProveedor = async (id) => {
    if (!window.confirm("¿Seguro que querés eliminar este proveedor?")) return;

    try {
      setDeletingId(id);
      await deleteProveedor(id);

      setProveedores((prev) => prev.filter((p) => p.id !== id));
      setTotalElements((prev) => Math.max(0, prev - 1));
    } catch (e) {
      console.error(e);
      alert("Ocurrió un error al eliminar el proveedor.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleNuevoProveedor = () => {
    setErrorAlta("");
    setShowModal(true);
  };

  const handleCloseModal = () => {
    if (saving) return;
    setShowModal(false);
    setErrorAlta("");
  };

  const handleSaveProveedor = async (data) => {
    try {
      setSaving(true);
      setErrorAlta("");

      const created = await createProveedor(data);

      setProveedores((prev) => [...prev, created]);
      setTotalElements((prev) => prev + 1);

      setShowModal(false);
    } catch (e) {
      setErrorAlta(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Wrapper que ocupa todo el alto disponible dentro del container */}
      <div className="d-flex flex-column flex-grow-1 h-100">
        {/* Botonera */}
        <div className="d-flex justify-content-end mb-3">
          <button
            type="button"
            className="btn btn-primary d-flex align-items-center"
            onClick={handleNuevoProveedor}
          >
            <i className="fa-solid fa-plus me-2"></i>
            Nuevo proveedor
          </button>
        </div>

        {/* Card principal: que también se estire */}
        <div className="card shadow-sm flex-grow-1 d-flex flex-column">
          {/* Header */}
          <div className="card-header bg-white">
            <div className="d-flex align-items-start">
              <i className="fa-solid fa-users fa-2x me-3 mt-2"></i>
              <div>
                <h5 className="mb-1">Gestión de proveedores</h5>
                <small className="text-muted">
                  Alta, baja y consulta de proveedores.
                </small>
              </div>
            </div>
          </div>

          {/* Body que deja crecer a la tabla */}
          <div
            className="card-body d-flex flex-column"
            style={{ minHeight: 0 }}
          >
            {!loadingInitial && !error && (
              <ProveedoresTable
                proveedores={proveedores}
                onLoadMore={handleLoadMore}
                hasMore={hasMore}
                loadingMore={loadingMore}
                onRemove={handleRemoveProveedor}
                deletingId={deletingId}
              />
            )}
          </div>
        </div>
      </div>

      {/* Modal de alta */}
      <ProveedorModal
        show={showModal}
        onClose={handleCloseModal}
        onSave={handleSaveProveedor}
        saving={saving}
        serverError={errorAlta}
      />
    </>
  );
};

export default ProveedoresPage;
