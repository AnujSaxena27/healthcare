import axios from 'axios';

// The implementation plan mandates using "http://localhost:8000"
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Interceptor to handle global errors and 403 redirection
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 403) {
      // Avoid redirect loops if already on login
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// === AUTHENTICATION & SESSION ===
export const login = (usr, pwd) => {
  return api.post('/api/method/login', { usr, pwd });
};

export const logout = () => {
  return api.get('/api/method/logout');
};

export const getLoggedUser = () => {
  return api.get('/api/method/frappe.auth.get_logged_user');
};

// === RESOURCE APIs (General Fetch) ===
export const getPatients = () => {
  return api.get('/api/resource/Patient');
};

export const getPractitioners = () => {
  return api.get('/api/resource/Healthcare Practitioner');
};

export const getPatientVisits = (filters = [], fields = [], orderBy = '') => {
  let url = '/api/resource/Patient Visit?';
  const params = [];
  
  if (fields.length > 0) {
    params.push(`fields=${encodeURIComponent(JSON.stringify(fields))}`);
  }
  
  if (filters.length > 0) {
    params.push(`filters=${encodeURIComponent(JSON.stringify(filters))}`);
  }

  if (orderBy) {
    params.push(`order_by=${encodeURIComponent(orderBy)}`);
  }

  url += params.join('&');
  return api.get(url);
};

export const createPatientVisit = (data) => {
  return api.post('/api/resource/Patient Visit', data);
};

export const updatePatientVisit = (name, data) => {
  return api.put(`/api/resource/Patient Visit/${encodeURIComponent(name)}`, data);
};

export const deletePatientVisit = (name) => {
  return api.delete(`/api/resource/Patient Visit/${encodeURIComponent(name)}`);
};

// === DROPDOWN APIs ===
export const getPatientDropdown = () => {
  return api.get('/api/resource/Patient?fields=["name","patient_name"]');
};

export const getPractitionerDropdown = () => {
  return api.get('/api/resource/Healthcare Practitioner?fields=["name","practitioner_name"]');
};

// === REPORT APIs ===
export const getDashboardStats = async () => {
  const response = await api.post('/api/method/frappe.desk.query_report.run', {
    report_name: 'Daily Patient Visit Summary'
  });
  // Service layer extracts message.result and transforms it
  const result = response.data?.message?.result || [];
  
  // Transform logic assuming report returns specific columns, 
  // since no mock data is allowed and we need metrics, we map the results safely.
  let stats = {
    totalAppointments: 0,
    checkedIn: 0,
    consultationDone: 0,
    billingPending: 0,
    completed: 0
  };

  if (result.length > 0) {
    // Attempt mapping if result row dictates these counts, fallback to safe extraction
    const row = result[0];
    stats = {
      totalAppointments: row.total_appointments || 0,
      checkedIn: row.checked_in || 0,
      consultationDone: row.consultation_done || 0,
      billingPending: row.billing_pending || 0,
      completed: row.completed || 0
    };
  }

  return stats;
};

export default api;
