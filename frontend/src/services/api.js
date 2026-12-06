// Servicio de API del frontend hacia el API Gateway (puerto 8080) con respaldo directo a microservicios

export const API_BASE_URL = (import.meta.env?.VITE_API_URL || 'http://localhost:8080/api/v1').replace(/\/+$/, '');
const AUTH_DIRECT_URL = 'http://localhost:8084/api/v1';
const INVENTARIO_DIRECT_URL = 'http://localhost:8081/api/v1';

// Verificar estado de salud del microservicio de Autenticacion (PostgreSQL)
export async function checkAuthHealthApi() {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/health`);
    if (res.ok) return true;
  } catch {
    // Fallback a puerto directo de service-auth si no se levantó API Gateway
  }
  const res = await fetch(`${AUTH_DIRECT_URL}/auth/health`);
  return res.ok;
}

// Autenticacion contra el microservicio de Auth (Service Auth - PostgreSQL)
export async function loginApi({ username, password }) {
  const payload = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  };

  try {
    const res = await fetch(`${API_BASE_URL}/auth/login`, payload);
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch {
    const res = await fetch(`${AUTH_DIRECT_URL}/auth/login`, payload);
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }
}

// Busqueda de disponibilidad de medicamentos en el microservicio de Inventario
export async function buscarInventarioApi(medicamento) {
  const query = encodeURIComponent(medicamento);
  try {
    const res = await fetch(`${API_BASE_URL}/inventario/buscar?medicamento=${query}`);
    const data = await res.json().catch(() => []);
    return { ok: res.ok, data: Array.isArray(data) ? data : [] };
  } catch {
    const res = await fetch(`${INVENTARIO_DIRECT_URL}/inventario/buscar?medicamento=${query}`);
    const data = await res.json().catch(() => []);
    return { ok: res.ok, data: Array.isArray(data) ? data : [] };
  }
}
