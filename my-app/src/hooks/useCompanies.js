import { useState, useEffect } from 'react';
import { companyAPI } from '../services/api';

export const useCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    name: '',
    industry: '',
    location: '',
    size: ''
  });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    loadCompanies();
  }, [filters, sortBy, sortOrder]);

  const loadCompanies = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await companyAPI.getCompanies();
      
      // Apply filters
      let filteredData = data.filter(company => {
        return (
          company.name.toLowerCase().includes(filters.name.toLowerCase()) &&
          (filters.industry === '' || company.industry === filters.industry) &&
          (filters.location === '' || company.location === filters.location) &&
          (filters.size === '' || company.size === filters.size)
        );
      });

      // Apply sorting
      filteredData.sort((a, b) => {
        const aValue = a[sortBy];
        const bValue = b[sortBy];
        
        if (sortOrder === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });

      setCompanies(filteredData);
    } catch (err) {
      setError('Failed to load companies. Please try again later.');
      console.error('Error loading companies:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const updateSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  // Pagination calculations
  const totalPages = Math.ceil(companies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCompanies = companies.slice(startIndex, startIndex + itemsPerPage);

  return {
    companies: paginatedCompanies,
    allCompanies: companies,
    loading,
    error,
    filters,
    sortBy,
    sortOrder,
    currentPage,
    totalPages,
    itemsPerPage,
    updateFilters,
    updateSort,
    setCurrentPage,
    refetch: loadCompanies
  };
};