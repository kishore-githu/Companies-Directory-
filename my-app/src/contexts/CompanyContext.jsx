import React, { createContext, useContext, useState, useEffect } from 'react';
import { companyAPI } from '../services/api';

const CompanyContext = createContext();

export const useCompanyContext = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompanyContext must be used within a CompanyProvider');
  }
  return context;
};

export const CompanyProvider = ({ children }) => {
  const [industries, setIndustries] = useState([]);
  const [locations, setLocations] = useState([]);
  const [sizes, setSizes] = useState(['1-50', '50-100', '100-500', '500-1000', '1000-5000', '5000+']);

  useEffect(() => {
    loadFilterOptions();
  }, []);

  const loadFilterOptions = async () => {
    try {
      const [industriesData, locationsData] = await Promise.all([
        companyAPI.getIndustries(),
        companyAPI.getLocations()
      ]);
      setIndustries(industriesData);
      setLocations(locationsData);
    } catch (error) {
      console.error('Error loading filter options:', error);
    }
  };

  const value = {
    industries,
    locations,
    sizes
  };

  return (
    <CompanyContext.Provider value={value}>
      {children}
    </CompanyContext.Provider>
  );
};