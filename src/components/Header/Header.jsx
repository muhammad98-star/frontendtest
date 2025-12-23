import { useState } from 'react';
import './Header.css';
import userImage from '../../images/user.jpg';

const Header = () => {
  const [activeNav, setActiveNav] = useState('Find Jobs');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    'Find Jobs',
    'Top Companies',
    'Job Tracker',
    'My Calendar',
    'Documents',
    'Messages',
    'Notifications'
  ];

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <div className="logo-container">
       <svg width="42" height="39" viewBox="0 0 42 39" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M34.1394 0.803527C36.7845 2.41541 37.6877 6.04216 36.1393 8.79579L23.3656 31.2951C21.8172 34.0486 18.3336 34.989 15.6885 33.3771C13.0433 31.7652 12.1401 28.1383 13.6885 25.3847L26.4623 2.88555C28.0105 0.0647459 31.4299 -0.808357 34.1394 0.803527Z" fill="#01274E"/>
<path d="M3.6794 34.8787C7.32447 39.4615 15.1448 39.528 22.8989 35.6758C16.8017 38.2661 10.9032 38.0003 8.05348 34.4137C4.20959 29.5653 7.52328 20.4663 15.5424 14.0237C23.5617 7.58118 33.1713 6.31925 37.0815 11.1677C38.8709 13.4259 39.1359 16.5475 38.0756 19.9348C39.9312 15.352 39.8651 10.902 37.4129 7.84684C32.8399 2.06854 21.5072 3.4633 12.2288 10.9685C2.88411 18.3407 -0.959779 29.1004 3.6794 34.8787Z" fill="#0154AA"/>
<path d="M37.6617 21.3668C37.6617 21.3668 40.3675 17.8283 41.0854 14.5337C41.0854 14.5337 40.3675 15.8149 39.2079 16.3641C39.2079 16.3641 38.0483 20.6348 37.6617 21.3668Z" fill="#0154AA"/>
<path d="M4.85018 16.2407C6.70138 13.8339 8.96392 11.4938 11.5693 9.48817C12.2549 8.9533 13.0091 8.41846 13.6947 7.95047L11.1579 3.73853C9.44389 0.930577 5.81006 0.0614539 2.93044 1.66599C0.11937 3.27053 -0.840511 6.88076 0.804997 9.62187L4.85018 16.2407Z" fill="#0154AA"/>
<path d="M13.6448 32.1378C14.154 33.0137 14.7903 33.6873 15.6176 34.2261C18.2266 35.8428 21.663 34.9671 23.1903 32.1378L23.3176 31.8686L27.3904 24.5263C26.945 25.2671 24.5904 28.3658 22.4266 24.9304L18.354 17.6554L17.5903 16.2409C17.463 16.3757 17.3358 16.443 17.2084 16.5776C13.8994 19.4069 11.4175 22.9095 10.272 26.1428L13.6448 32.1378Z" fill="#0154AA"/>
</svg>

        </div>
        <nav className="header-nav">
          {navItems.map((item) => (
            <button
              key={item}
              className={`nav-link ${activeNav === item ? 'active' : ''}`}
              onClick={() => setActiveNav(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>
      <div className="header-right">
        <div className="search-bar">
   <svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.2499 16.2707L13.6565 13.6773" stroke="#737A91" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"/>
<path d="M12.8476 6.81944C12.8428 8.23721 12.3401 9.60824 11.4273 10.6931C10.5145 11.778 9.24967 12.5077 7.85361 12.755C6.45756 13.0022 5.01902 12.7512 3.78919 12.0458C2.55936 11.3403 1.61641 10.2253 1.12498 8.89545C0.633559 7.56556 0.624896 6.1053 1.10051 4.76967C1.57611 3.43405 2.50577 2.30794 3.72714 1.58797C4.94851 0.868 6.38397 0.599947 7.78286 0.830597C9.18175 1.06125 10.4552 1.77595 11.3808 2.84991" stroke="#737A91" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"/>
</svg>

          <input type="text" placeholder="Search" />
        </div>
        <button className="resume-builder-btn">Resume Builder</button>
        <div className="user-profile">
          <img 
            src={userImage} 
            alt="User profile" 
            className="profile-avatar"
          />
        </div>
      </div>
      <button 
        className="mobile-menu-toggle"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-menu-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Menu Sidebar */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <div className="mobile-menu-logo">
            <svg width="42" height="39" viewBox="0 0 42 39" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M34.1394 0.803527C36.7845 2.41541 37.6877 6.04216 36.1393 8.79579L23.3656 31.2951C21.8172 34.0486 18.3336 34.989 15.6885 33.3771C13.0433 31.7652 12.1401 28.1383 13.6885 25.3847L26.4623 2.88555C28.0105 0.0647459 31.4299 -0.808357 34.1394 0.803527Z" fill="#01274E"/>
              <path d="M3.6794 34.8787C7.32447 39.4615 15.1448 39.528 22.8989 35.6758C16.8017 38.2661 10.9032 38.0003 8.05348 34.4137C4.20959 29.5653 7.52328 20.4663 15.5424 14.0237C23.5617 7.58118 33.1713 6.31925 37.0815 11.1677C38.8709 13.4259 39.1359 16.5475 38.0756 19.9348C39.9312 15.352 39.8651 10.902 37.4129 7.84684C32.8399 2.06854 21.5072 3.4633 12.2288 10.9685C2.88411 18.3407 -0.959779 29.1004 3.6794 34.8787Z" fill="#0154AA"/>
              <path d="M37.6617 21.3668C37.6617 21.3668 40.3675 17.8283 41.0854 14.5337C41.0854 14.5337 40.3675 15.8149 39.2079 16.3641C39.2079 16.3641 38.0483 20.6348 37.6617 21.3668Z" fill="#0154AA"/>
              <path d="M4.85018 16.2407C6.70138 13.8339 8.96392 11.4938 11.5693 9.48817C12.2549 8.9533 13.0091 8.41846 13.6947 7.95047L11.1579 3.73853C9.44389 0.930577 5.81006 0.0614539 2.93044 1.66599C0.11937 3.27053 -0.840511 6.88076 0.804997 9.62187L4.85018 16.2407Z" fill="#0154AA"/>
              <path d="M13.6448 32.1378C14.154 33.0137 14.7903 33.6873 15.6176 34.2261C18.2266 35.8428 21.663 34.9671 23.1903 32.1378L23.3176 31.8686L27.3904 24.5263C26.945 25.2671 24.5904 28.3658 22.4266 24.9304L18.354 17.6554L17.5903 16.2409C17.463 16.3757 17.3358 16.443 17.2084 16.5776C13.8994 19.4069 11.4175 22.9095 10.272 26.1428L13.6448 32.1378Z" fill="#0154AA"/>
            </svg>
          </div>
          <button 
            className="mobile-menu-close"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <nav className="mobile-menu-nav">
          {navItems.map((item) => (
            <button
              key={item}
              className={`mobile-nav-link ${activeNav === item ? 'active' : ''}`}
              onClick={() => {
                setActiveNav(item);
                setIsMobileMenuOpen(false);
              }}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;

