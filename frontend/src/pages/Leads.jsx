import { useLeads } from '../hooks/useLeads';
import LeadFilters from '../components/Leads/LeadFilters';
import LeadList from '../components/Leads/LeadList';

const Leads = () => {
  const { 
    leads, 
    loading, 
    error, 
    filters, 
    updateLeadStatus, 
    applyFilters 
  } = useLeads();

  return (
    <div className="container-fluid">
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">Lead Management</h1>
      </div>

      <LeadFilters 
        onFilterChange={applyFilters}
        currentFilters={filters}
      />

      <LeadList 
        leads={leads}
        loading={loading}
        error={error}
        onStatusUpdate={updateLeadStatus}
      />
    </div>
  );
};

export default Leads;