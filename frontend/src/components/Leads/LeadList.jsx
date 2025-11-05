import LeadCard from './LeadCard';
import LoadingSpinner from '../Common/LoadingSpinner';
import './Leads.css';

const LeadList = ({ leads, loading, error, onStatusUpdate }) => {
  if (loading) return <LoadingSpinner />;
  
  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        Error loading leads: {error}
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
        <h4>No leads found</h4>
        <p className="text-muted">Try adjusting your filters or check back later.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>Total Leads: {leads.length}</h5>
      </div>
      
      <div className="row">
        {leads.map(lead => (
          <div key={lead._id} className="col-lg-6 col-xl-4 mb-4">
            <LeadCard 
              lead={lead} 
              onStatusUpdate={onStatusUpdate}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeadList;