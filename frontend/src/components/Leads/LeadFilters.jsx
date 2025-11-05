import { useState } from 'react';

const LeadFilters = ({ onFilterChange, currentFilters }) => {
  const [filters, setFilters] = useState({
    source: currentFilters.source || '',
    status: currentFilters.status || '',
    sort: currentFilters.sort || 'createdAt:desc'
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = { source: '', status: '', sort: 'createdAt:desc' };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">Filters & Sorting</h5>
        <div className="row g-3">
          <div className="col-md-3">
            <label className="form-label">Source</label>
            <select 
              className="form-select"
              value={filters.source}
              onChange={(e) => handleFilterChange('source', e.target.value)}
            >
              <option value="">All Sources</option>
              <option value="website">Website</option>
              <option value="meta_ads">Meta Ads</option>
              <option value="google_ads">Google Ads</option>
            </select>
          </div>
          
          <div className="col-md-3">
            <label className="form-label">Status</label>
            <select 
              className="form-select"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="lost">Lost</option>
            </select>
          </div>
          
          <div className="col-md-3">
            <label className="form-label">Sort By</label>
            <select 
              className="form-select"
              value={filters.sort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
            >
              <option value="createdAt:desc">Newest First</option>
              <option value="createdAt:asc">Oldest First</option>
              <option value="name:asc">Name A-Z</option>
              <option value="name:desc">Name Z-A</option>
            </select>
          </div>
          
          <div className="col-md-3 d-flex align-items-end">
            <button 
              className="btn btn-outline-secondary w-100"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadFilters;