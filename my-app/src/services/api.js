import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const companyAPI = {
  // Get all companies with optional filters and pagination
  getCompanies: async (params = {}) => {
    const response = await api.get('/companies', { params });
    return response.data;
  },

  // Get company by ID
  getCompany: async (id) => {
    const response = await api.get(`/companies/${id}`);
    return response.data;
  },

  // Get unique industries for filter dropdown
  getIndustries: async () => {
    const response = await api.get('/companies');
    const companies = response.data;
    const industries = [...new Set(companies.map(company => company.industry))];
    return industries;
  },

  // Get unique locations for filter dropdown
  getLocations: async () => {
    const response = await api.get('/companies');
    const companies = response.data;
    const locations = [...new Set(companies.map(company => company.location))];
    return locations;
  }
};

export default api;