const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Generic API call function
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Call Failed:', error);
    throw error;
  }
};

// Lead-related API calls
export const leadsAPI = {
  // Get all leads with optional filters
  getLeads: (filters = {}) => {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });

    return apiCall(`/api/leads?${params.toString()}`);
  },

  // Create a new lead
  createLead: (leadData) => {
    return apiCall('/leads', {
      method: 'POST',
      body: JSON.stringify(leadData),
    });
  },

  // Update a lead
  updateLead: (id, updateData) => {
    return apiCall(`/api/leads/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  },

  // use for fetch report 
  getAllLeadsReport: () => apiCall('/leads/reports/all')
};

// Analytics API calls
export const analyticsAPI = {
  getLeadStats: () => apiCall('/analytics/stats'),
};