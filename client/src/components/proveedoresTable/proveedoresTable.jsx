import React, { useRef, useEffect } from "react";

const ProveedoresTable = ({
  proveedores = [],
  onLoadMore,
  hasMore,
  loadingMore,
  onRemove,
  deletingId,
}) => {
  const scrollRef = useRef(null);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const root = scrollRef.current;
    const sentinel = sentinelRef.current;

    if (!root || !sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry.isIntersecting && hasMore && !loadingMore) {
          onLoadMore && onLoadMore();
        }
      },
      {
        root,
        rootMargin: "0px",
        threshold: 1.0,
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, loadingMore, onLoadMore]);

  const rows = Array.isArray(proveedores) ? proveedores : [];

  return (
      <div
        ref={scrollRef}
        style={{
          maxHeight: "520px",
          overflowY: "auto",
          border: "1px solid #ddd",
          borderRadius: "0.25rem",
        }}
      >
      <table className="table table-striped table-hover mb-0">
        <thead className="table-light sticky-top" style={{ top: 0 }}>
          <tr>
            <th>Nombre</th>
            <th>Razón social</th>
            <th>Dirección</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.razonSocial}</td>
              <td>{p.direccion}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onRemove && onRemove(p.id)}
                  disabled={deletingId === p.id}
                >
                  {deletingId === p.id ? (
                    <span className="spinner-border spinner-border-sm" />
                  ) : (
                    <i className="fa-solid fa-trash"></i>
                  )}
                </button>
              </td>
            </tr>
          ))}

          {/* Condición cuando se estan cargando proveedores nuevos por virtual scroll */}
          {loadingMore && (
            <tr>
              <td colSpan={4} className="text-center">
                Cargando más...
              </td>
            </tr>
          )}

          {/* Condición cuando el virtual scroll ya alcanzo el limite de proveedores */}
          {!hasMore && !loadingMore && rows.length > 0 && (
            <tr>
              <td colSpan={4} className="text-center text-muted">
                No hay más proveedores para mostrar.
              </td>
            </tr>
          )}

          {/* Condición cuando no hay proveedores en la respuesta */}
          {rows.length === 0 && !loadingMore && (
            <tr>
              <td colSpan={4} className="text-center text-muted">
                No se encontraron proveedores.
              </td>
            </tr>
          )}

          {/* Sentinel al fondo para el IntersectionObserver */}
          <tr ref={sentinelRef}>
            <td colSpan={4} />
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ProveedoresTable;
