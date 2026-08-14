const API_URL = "http://localhost/api";
const PRODUCTOS_URL = `${API_URL}/productos`;
const LOGIN_URL = `${API_URL}/login`;
const REGISTER_URL = `${API_URL}/register`;

const JSON_HEADERS = {
  "Content-Type": "application/json",
  Accept: "application/json",
  "X-Requested-With": "XMLHttpRequest"
};

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    ...JSON_HEADERS,
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

const parseResponse = async (res) => {
  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await res.json().catch(() => ({}))
    : {};

  if (!res.ok) {
    if (res.status === 401 || res.status === 403 || res.status === 500) {
      throw new Error(
        data.message ||
          data.error ||
          "La API no permitio la peticion. Verifica el login/token del backend."
      );
    }

    throw new Error(data.message || data.error || "Ocurrio un error con la API");
  }

  return data;
};

const normalizarListado = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.tiendas)) return data.tiendas;
  return [];
};

export const loginUsuario = async (credenciales) => {
  const res = await fetch(LOGIN_URL, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(credenciales)
  });

  return parseResponse(res);
};

export const registrarUsuario = async (usuario) => {
  const res = await fetch(REGISTER_URL, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(usuario)
  });

  return parseResponse(res);
};

export const getTiendas = async () => {
  const res = await fetch(PRODUCTOS_URL, {
    headers: getAuthHeaders()
  });
  const data = await parseResponse(res);

  return normalizarListado(data);
};

export const createTienda = async (tienda) => {
  const res = await fetch(PRODUCTOS_URL, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(tienda)
  });

  return parseResponse(res);
};

export const updateTienda = async (id, tienda) => {
  const res = await fetch(`${PRODUCTOS_URL}/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(tienda)
  });

  return parseResponse(res);
};

export const deleteTienda = async (id) => {
  const res = await fetch(`${PRODUCTOS_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders()
  });

  return parseResponse(res);
};
