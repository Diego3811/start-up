/**
 * Servicio API para comunicación con el backend
 * Cliente HTTP reutilizable para todas las llamadas al backend
 */

const API_URL = 'http://localhost:3001/api';

class APIClient {
  constructor(baseURL = API_URL) {
    this.baseURL = baseURL;
    this.token = this.getToken();
  }

  /**
   * Obtener token del localStorage
   */
  getToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token');
    }
    return null;
  }

  /**
   * Guardar token en localStorage
   */
  setToken(token) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
      this.token = token;
    }
  }

  /**
   * Limpiar token
   */
  clearToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      this.token = null;
    }
  }

  /**
   * Realizar petición HTTP genérica
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // ============ AUTH ============
  async register(empresaNombre, nombreUsuario, email, password) {
    const data = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        empresa_nombre: empresaNombre,
        nombre_usuario: nombreUsuario,
        email,
        password,
      }),
    });

    if (data.token) {
      this.setToken(data.token);
    }

    return data;
  }

  async login(email, password) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (data.token) {
      this.setToken(data.token);
    }

    return data;
  }

  async getMe() {
    return this.request('/auth/me');
  }

  async logout() {
    this.clearToken();
  }

  // ============ VENTAS ============
  async getVentas() {
    return this.request('/ventas');
  }

  async crearVenta(cliente, items, total, fecha) {
    return this.request('/ventas', {
      method: 'POST',
      body: JSON.stringify({ cliente, items, total, fecha }),
    });
  }

  async getVenta(id) {
    return this.request(`/ventas/${id}`);
  }

  async actualizarVenta(id, datos) {
    return this.request(`/ventas/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    });
  }

  async eliminarVenta(id) {
    return this.request(`/ventas/${id}`, { method: 'DELETE' });
  }

  // ============ INVENTARIO ============
  async getProductos() {
    return this.request('/inventario');
  }

  async crearProducto(nombre, codigo, descripcion, precio, cantidad, categoria) {
    return this.request('/inventario', {
      method: 'POST',
      body: JSON.stringify({
        nombre,
        codigo,
        descripcion,
        precio,
        cantidad,
        categoria,
      }),
    });
  }

  async getProducto(id) {
    return this.request(`/inventario/${id}`);
  }

  async actualizarProducto(id, datos) {
    return this.request(`/inventario/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    });
  }

  async eliminarProducto(id) {
    return this.request(`/inventario/${id}`, { method: 'DELETE' });
  }

  // ============ CLIENTES ============
  async getClientes() {
    return this.request('/clientes');
  }

  async crearCliente(nombre, email, telefono, empresa, direccion) {
    return this.request('/clientes', {
      method: 'POST',
      body: JSON.stringify({
        nombre,
        email,
        telefono,
        empresa,
        direccion,
      }),
    });
  }

  async getCliente(id) {
    return this.request(`/clientes/${id}`);
  }

  async actualizarCliente(id, datos) {
    return this.request(`/clientes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    });
  }

  async eliminarCliente(id) {
    return this.request(`/clientes/${id}`, { method: 'DELETE' });
  }

  // ============ USUARIOS ============
  async getUsuarios() {
    return this.request('/usuarios');
  }

  async crearUsuario(nombre, email, password, rol) {
    return this.request('/usuarios', {
      method: 'POST',
      body: JSON.stringify({ nombre, email, password, rol }),
    });
  }

  async actualizarUsuario(id, datos) {
    return this.request(`/usuarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    });
  }

  async eliminarUsuario(id) {
    return this.request(`/usuarios/${id}`, { method: 'DELETE' });
  }

  // ============ REPORTES ============
  async getResumen() {
    return this.request('/reportes/resumen');
  }

  async getVentasPorMes(mes) {
    return this.request(`/reportes/ventas/mes/${mes}`);
  }

  async getInventarioBajoStock() {
    return this.request('/reportes/inventario/bajo-stock');
  }

  async getClientesTop() {
    return this.request('/reportes/clientes/top');
  }
}

export const api = new APIClient();
