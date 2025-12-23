import './ChartCard.css';

const ChartCard = ({ title, children, action }) => {
  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <h2 className="chart-title">{title}</h2>
        {action && (
          <button className="chart-action">{action}</button>
        )}
      </div>
      <div className="chart-card-body">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;

