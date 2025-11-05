const StatsCard = ({ title, value, subtitle, icon, color = 'primary' }) => {
  return (
    <div className={`card bg-${color} text-white mb-4`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <div className="text-white-50 small">{title}</div>
            <div className="h4 mb-0">{value}</div>
            {subtitle && <div className="small text-white-50">{subtitle}</div>}
          </div>
          <div className="col-auto">
            <i className={`fas fa-${icon} fa-2x text-white-50`}></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;