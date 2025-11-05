import { useState, useEffect } from 'react';
import { leadsAPI } from '../services/api';

export const useLeads = (initialFilters = {}) => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);

  // Fetch leads
  const fetchLeads = async (newFilters = filters) => {
    try {
      setLoading(true);
      setError(null);
      const data = await leadsAPI.getLeads(newFilters);
      setLeads(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Update lead status
  const updateLeadStatus = async (leadId, newStatus) => {
    try {
      const updatedLead = await leadsAPI.updateLead(leadId, { status: newStatus });
      setLeads(prevLeads => 
        prevLeads.map(lead => 
          lead._id === leadId ? updatedLead : lead
        )
      );
      return updatedLead;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Apply new filters
  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    fetchLeads(newFilters);
  };

  // Refresh leads
  const refreshLeads = () => {
    fetchLeads();
  };

  // Initial load
  useEffect(() => {
    fetchLeads();
  }, []);

  return {
    leads,
    loading,
    error,
    filters,
    fetchLeads: refreshLeads,
    updateLeadStatus,
    applyFilters,
  };
};