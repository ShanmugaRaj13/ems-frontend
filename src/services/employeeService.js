// ============================================================
// EMS Pro — Employee Service
// Calls Spring Boot /employees endpoints.
// Supports optional query params for search, filter, pagination.
// ============================================================

import api from './axiosInstance';

export const employeeService = {

  /**
   * GET /employees
   * Accepts optional params: { page, size, sortBy, sortDir, keyword, department, status }
   */
  getAll: (params = {}) => api.get('/employees', { params }),

  /** GET /employees/:id */
  getById: (id) => api.get(`/employees/${id}`),

  /** POST /employees */
  create: (payload) => api.post('/employees', payload),

  /** PUT /employees/:id */
  update: (id, payload) => api.put(`/employees/${id}`, payload),

  /** DELETE /employees/:id */
  remove: (id) => api.delete(`/employees/${id}`),
};
