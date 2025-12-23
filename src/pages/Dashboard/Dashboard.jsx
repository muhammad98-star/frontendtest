import Header from '../../components/Header/Header';
import ProfileSidebar from '../../components/ProfileSidebar/ProfileSidebar';
import JobSearch from '../../components/JobSearch/JobSearch';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <Header />
      <div className="dashboard-layout">
        <ProfileSidebar />
        <main className="dashboard-main">
          <JobSearch />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

