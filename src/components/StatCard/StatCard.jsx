import './StatCard.css';

const StatCard = ({ title, value, change, icon, trend = 'up' }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <h3 className="stat-title">{title}</h3>
        <div className="stat-icon">{icon}</div>
      </div>
      <div className="stat-card-body">
        <div className="stat-value">{value}</div>
        <div className={`stat-change ${trend}`}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            {trend === 'up' ? (
              <path d="M8 4L12 8H9V12H7V8H4L8 4Z" fill="currentColor"/>
            ) : (
              <path d="M8 12L4 8H7V4H9V8H12L8 12Z" fill="currentColor"/>
            )}
          </svg>
          <span>{change}</span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;

