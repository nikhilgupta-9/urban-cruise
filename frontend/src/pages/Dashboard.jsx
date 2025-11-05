import { useState, useEffect } from 'react';
import { leadsAPI, analyticsAPI } from '../services/api';
import StatsCard from '../components/Common/StatsCard';
import LoadingSpinner from '../components/Common/LoadingSpinner';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentLeads, setRecentLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // here we get all leads to calculate stats
        const leads = await leadsAPI.getLeads();
        
        // Calculate basic stats
        const totalLeads = leads.length;
        const newLeads = leads.filter(lead => lead.status === 'new').length;
        const contactedLeads = leads.filter(lead => lead.status === 'contacted').length;
        const qualifiedLeads = leads.filter(lead => lead.status === 'qualified').length;
        
        // Get source distribution
        const sourceCounts = leads.reduce((acc, lead) => {
          acc[lead.source] = (acc[lead.source] || 0) + 1;
          return acc;
        }, {});

        setStats({
          total: totalLeads,
          new: newLeads,
          contacted: contactedLeads,
          qualified: qualifiedLeads,
          sources: sourceCounts
        });

        // Get recent leads (last 5)
        setRecentLeads(leads.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid">
      <div className="d-sm-flex align-items-center justify-content-between mb-4">
        <h1 className="h3 mb-0 text-gray-800">Dashboard</h1>
      </div>

      
      <div className="row">
        <div className="col-xl-3 col-md-6 mb-4">
          <StatsCard 
            title="TOTAL LEADS" 
            value={stats?.total || 0}
            subtitle="All time"
            icon="users"
            color="primary"
          />
        </div>
        
        <div className="col-xl-3 col-md-6 mb-4">
          <StatsCard 
            title="NEW LEADS" 
            value={stats?.new || 0}
            subtitle="Need attention"
            icon="exclamation-circle"
            color="warning"
          />
        </div>
        
        <div className="col-xl-3 col-md-6 mb-4">
          <StatsCard 
            title="CONTACTED" 
            value={stats?.contacted || 0}
            subtitle="In progress"
            icon="comments"
            color="info"
          />
        </div>
        
        <div className="col-xl-3 col-md-6 mb-4">
          <StatsCard 
            title="QUALIFIED" 
            value={stats?.qualified || 0}
            subtitle="Hot leads"
            icon="chart-line"
            color="success"
          />
        </div>
      </div>

     

      <div className="row">
        <div className="col-lg-8">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Recent Leads</h6>
            </div>
            <div className="card-body">
              {recentLeads.length === 0 ? (
                <p className="text-muted">No recent leads</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-bordered" width="100%" cellSpacing="0">
                    <thead>
                      <tr>
                         <th>Name</th>
                        <th>Email</th>
                         <th>Source</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentLeads.map(lead => (
                        <tr key={lead._id}>
                          <td>{lead.name}</td>
                          <td>{lead.email}</td>
                          <td>
                            <span className={`badge bg-${lead.source === 'website' ? 'primary' : lead.source === 'meta_ads' ? 'facebook' : 'google'}`}>
                              {lead.source.replace('_', ' ')}
                            </span>
                          </td>
                          <td>
                            <span className={`badge bg-${lead.status === 'new' ? 'warning' : lead.status === 'contacted' ? 'info' : lead.status === 'qualified' ? 'success' : 'danger'}`}>
                              {lead.status}
                            </span>
                          </td>
                          <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        
        <div className="col-lg-4">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Lead Sources</h6>
            </div>
            <div className="card-body">
              {stats?.sources && Object.entries(stats.sources).map(([source, count]) => (
                <div key={source} className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span className="text-capitalize">{source.replace('_', ' ')}</span>
                    <span className="font-weight-bold">{count}</span>
                  </div>
                  <div className="progress">
                    <div 
                      className={`progress-bar bg-${source === 'website' ? 'primary' : source === 'meta_ads' ? 'facebook' : 'google'}`}
                      style={{ width: `${(count / stats.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;