import { useState } from 'react';
import './ProfileSidebar.css';
import userSidebarImage from '../../images/user-sidebar.jpg';
import userCoverImage from '../../images/user-cover.jpg';

const ProfileSidebar = () => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  return (
    <aside className="profile-sidebar">
      {/* Profile Card */}
      <div className="profile-card">
        <div 
          className="profile-card-background"
          style={{ backgroundImage: `url(${userCoverImage})` }}
        >
          <div className="profile-card-overlay"></div>
        </div>
        <div className="profile-card-content">
          <div className="profile-picture-wrapper">
            <img 
              src={userSidebarImage} 
              alt="Albert Flores" 
              className="profile-picture"
            />
          </div>
          <h2 className="profile-name">Albert Flores</h2>
          <p className="profile-titles">
            Senior Product Designer | UI/UX Designer | Graphic Designer | Web...
          </p>
          <p className="profile-location">Clinton, Maryland</p>
        </div>
      </div>

      {/* Statistics Card */}
      <div className="statistics-card">
        <div className="stat-item">
          <span className="stat-label">Profile Visitors</span>
          <span className="stat-value">140</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Resume Viewers</span>
          <span className="stat-value">20</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">My Jobs</span>
          <span className="stat-value">88</span>
        </div>
      </div>

      {/* Calendar Card */}
      <div className="calendar-card">
        <button 
          className="calendar-header"
          onClick={() => setIsCalendarOpen(!isCalendarOpen)}
        >
          <div className="calendar-header-left">
            <h3 className="calendar-title">My calendar</h3>
            <p className="calendar-subtitle">Upcoming Interviews</p>
          </div>
          <svg width="13" height="8" viewBox="0 0 13 8" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.91 2.20765e-05L12.97 1.06102L7.193 6.84002C7.10043 6.93318 6.99036 7.00711 6.86911 7.05755C6.74786 7.108 6.61783 7.13397 6.4865 7.13397C6.35517 7.13397 6.22514 7.108 6.10389 7.05755C5.98264 7.00711 5.87257 6.93318 5.78 6.84002L7.24192e-08 1.06102L1.06 0.00102187L6.485 5.42502L11.91 2.20765e-05Z" fill="#333333"/>
</svg>

        </button>
        {isCalendarOpen && (
          <div className="calendar-content">
            {/* Calendar content will go here when expanded */}
          </div>
        )}
      </div>
    </aside>
  );
};

export default ProfileSidebar;

