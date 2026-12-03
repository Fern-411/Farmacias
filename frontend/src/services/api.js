// Servicio de API del frontend hacia el API Gateway (puerto 8080)

export const API_BASE_URL = (import.meta.env?.VITE_API_URL || 'http://localhost:8080/api/v1').replace(/\/+$/, '');

// Autenticacion contra el microservicio de Auth (Service Auth - PostgreSQL)
export async function loginApi({ username, password }) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

// Busqueda de disponibilidad de medicamentos en el microservicio de Inventario
export async function buscarInventarioApi(medicamento) {
  const res = await fetch(`${API_BASE_URL}/inventario/buscar?medicamento=${encodeURIComponent(medicamento)}`);
  const data = await res.json().catch(() => []);
  return { ok: res.ok, data: Array.isArray(data) ? data : [] };
}
