const LeadCard = ({ lead, onStatusUpdate }) => {
  const getStatusBadge = (status) => {
    const statusConfig = {
      new: 'bg-warning',
      contacted: 'bg-info',
      qualified: 'bg-success',
      lost: 'bg-danger'
    };
    return statusConfig[status] || 'bg-secondary';
  };

  const getSourceBadge = (source) => {
    const sourceConfig = {
      website: 'bg-primary',
      meta_ads: 'bg-facebook',
      google_ads: 'bg-google'
    };
    return sourceConfig[source] || 'bg-secondary';
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await onStatusUpdate(lead._id, newStatus);
    } catch (error) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title mb-0">{lead.name}</h5>
          <div>
            <span className={`badge ${getStatusBadge(lead.status)} me-1`}>
              {lead.status.toUpperCase()}
            </span>
            <span className={`badge ${getSourceBadge(lead.source)}`}>
              {lead.source.replace('_', ' ').toUpperCase()}
            </span>
          </div>
        </div>
        
        <div className="mb-2">
          <i className="fas fa-envelope me-2 text-muted"></i>
          <a href={`mailto:${lead.email}`} className="text-decoration-none">
            {lead.email}
          </a>
        </div>
        
        {lead.phone && (
          <div className="mb-2">
            <i className="fas fa-phone me-2 text-muted"></i>
            <a href={`tel:${lead.phone}`} className="text-decoration-none">
              {lead.phone}
            </a>
          </div>
        )}
        
        {lead.service && (
          <div className="mb-2">
            <i className="fas fa-briefcase me-2 text-muted"></i>
            <span className="text-muted">{lead.service}</span>
          </div>
        )}
        
        {lead.campaign && (
          <div className="mb-2">
            <i className="fas fa-bullhorn me-2 text-muted"></i>
            <small className="text-muted">Campaign: {lead.campaign}</small>
          </div>
        )}
        
        <div className="d-flex justify-content-between align-items-center mt-3">
          <small className="text-muted">
            {new Date(lead.createdAt).toLocaleDateString()}
          </small>
          
          <div className="dropdown">
            <button 
              className="btn btn-sm btn-outline-secondary dropdown-toggle" 
              type="button" 
              data-bs-toggle="dropdown"
            >
              Change Status
            </button>
            <ul className="dropdown-menu">
              <li>
                <button 
                  className="dropdown-item" 
                  onClick={() => handleStatusChange('new')}
                >
                  New
                </button>
              </li>
              <li>
                <button 
                  className="dropdown-item" 
                  onClick={() => handleStatusChange('contacted')}
                >
                  Contacted
                </button>
              </li>
              <li>
                <button 
                  className="dropdown-item" 
                  onClick={() => handleStatusChange('qualified')}
                >
                  Qualified
                </button>
              </li>
              <li>
                <button 
                  className="dropdown-item" 
                  onClick={() => handleStatusChange('lost')}
                >
                  Lost
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadCard;