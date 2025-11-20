const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

export async function fetchBienvenida() {
  try {
    console.log(process.env.API_BASE_URL);
    const res = await fetch(`${API_BASE_URL}/api/info/bienvenida`);
    if (!res.ok) throw new Error("Error obteniendo mensaje de bienvenida");
    return await res.text();
  } catch (error) {
    console.error("Error en fetchBienvenida:", error);
  }
}

export async function fetchVersion() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/info/version`);
    if (!res.ok) throw new Error("Error obteniendo version");
    return await res.text();
  } catch (error) {
    console.error("Error en fetchVersion:", error);
  }
}
