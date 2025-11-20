const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const GRAPHQL_URL = `${API_BASE_URL}/graphql`;

const LISTA_PROVEEDORES_QUERY = `
  query Lista($page: Int, $size: Int) {
    proveedores(page: $page, size: $size) {
      page
      size
      totalElements
      content {
        id
        nombre
        razonSocial
        direccion
      }
    }
  }
`;

/* Función que consulta al backend por los proveedores pero con query de graphQl */
export async function fetchProveedores(page = 0, size = 10) {
  const res = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: LISTA_PROVEEDORES_QUERY,
      variables: { page, size },
    }),
  });

  if (!res.ok) {
    throw new Error(`Error HTTP al llamar GraphQL: ${res.status}`);
  }

  const json = await res.json();
  console.log("GraphQL response:", json);

  if (json.errors) {
    console.error("GraphQL errors:", json.errors);
    throw new Error("Error en GraphQL");
  }

  const data = json.data?.proveedores;

  const content = Array.isArray(data?.content) ? data.content : [];

  return {
    items: content,
    page: data?.page ?? page,
    size: data?.size ?? size,
    totalElements: data?.totalElements ?? content.length,
  };
}

/* Función que realiza un method DELETE en el backend para eliminar un proveedor por ID */
export async function deleteProveedor(id) {
  const res = await fetch(`${API_BASE_URL}/api/proveedores/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error(`Error al eliminar proveedor ${id}: ${res.status}`);
  }

  return true;
}

/* Función que realiza una inserción del proveedor en la base de datos */
export async function createProveedor({ nombre, razonSocial, direccion }) {
  const res = await fetch(`${API_BASE_URL}/api/proveedores`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nombre, razonSocial, direccion }),
  });

  if (!res.ok) {
    /* Aprovechamos la exepcion creada en el backend cuando tenemos un proveedor repetido y la mostramos. 
    Tambien podriamos validar codigo del estado para estar seguros. */
    let message = "Error al crear el proveedor";
    try {
      const errorBody = await res.json();
      if (errorBody && errorBody.message) {
        message = errorBody.message;
      }
    } catch {
      try {
        const text = await res.text();
        if (text) message = text;
      } catch {}
    }
    throw new Error(message);
  }

  return res.json();
}
