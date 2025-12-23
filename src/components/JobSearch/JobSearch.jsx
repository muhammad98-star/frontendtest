import { useState } from 'react';
import './JobSearch.css';
import JobCard from '../JobCard/JobCard';

const JobSearch = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');

  const similarTags = ['Frontend', 'Backend', 'Graphic Designer'];

  const featuredJobs = [
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    }
  ];

  const recommendedJobs = [
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    },
    {
      title: 'UI/UX Designer',
      team: 'Teams',
      location: 'Seattle, USA (Remote)',
      postedTime: '1 day ago',
      applicants: '22'
    }
  ];

  return (
    <div className="job-search-container">
      <div className="job-search-header">
        <h1 className="job-search-title">
          Find your Dream Job, <span className="highlight">Albert!</span>
        </h1>
        <p className="job-search-subtitle">
          Explore the latest job openings and apply for the best opportunities available today!
        </p>
      </div>

      <div className="job-search-bar">
        <input
          type="text"
          className="search-input job-title-input"
          placeholder="Job Title, Company, or Keywords"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />
        
        <div className="select-wrapper">
          <select
            className="search-select"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Select Location</option>
            <option value="remote">Remote</option>
            <option value="new-york">New York</option>
            <option value="california">California</option>
            <option value="texas">Texas</option>
          </select>
          <svg className="select-chevron" width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L6 6L11 1" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="select-wrapper mini">
          <select
            className="search-select"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <option value="">Job Type</option>
            <option value="full-time">Full Time</option>
            <option value="part-time">Part Time</option>
            <option value="contract">Contract</option>
            <option value="freelance">Freelance</option>
          </select>
          <svg className="select-chevron" width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L6 6L11 1" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <button className="search-button">
        <svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.2499 16.2707L13.6565 13.6773" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"/>
<path d="M12.8476 6.81944C12.8428 8.23721 12.3401 9.60824 11.4273 10.6931C10.5145 11.778 9.24967 12.5077 7.85361 12.755C6.45756 13.0022 5.01902 12.7512 3.78919 12.0458C2.55936 11.3403 1.61641 10.2253 1.12498 8.89545C0.633559 7.56556 0.624896 6.1053 1.10051 4.76967C1.57611 3.43405 2.50577 2.30793 3.72714 1.58797C4.94851 0.867998 6.38397 0.599945 7.78286 0.830595C9.18175 1.06124 10.4552 1.77595 11.3808 2.84991" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"/>
</svg>

          <span>Search</span>
        </button>
      </div>

      <div className="similar-section">
        <span className="similar-label">Similar:</span>
        <div className="similar-tags">
          {similarTags.map((tag, index) => (
            <span key={index} className="similar-tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="divider-line"></div>

      <div className="featured-jobs-section">
        <h2 className="featured-jobs-title">Featured Jobs</h2>
        <a href="#" className="featured-jobs-link">See Featured Jobs</a>
      </div>

      <div className="job-cards-container">
        {featuredJobs.map((job, index) => (
          <JobCard key={index} job={job} />
        ))}
      </div>
      <div className="divider-line"></div>

      <div className="featured-jobs-section">
        <h2 className="featured-jobs-title">Recommended Jobs</h2>
        <a href="#" className="featured-jobs-link">See Recommended Jobs</a>
      </div>

      <div className="job-cards-container recommended-jobs">
        {recommendedJobs.map((job, index) => (
          <JobCard key={`recommended-${index}`} job={job} />
        ))}
      </div>
      <div className="divider-line"></div>

      <div className="featured-jobs-section">
        <h2 className="featured-jobs-title">Latest Jobs</h2>
        <a href="#" className="featured-jobs-link">See Latest Jobs</a>
      </div>

      <div className="job-cards-container recommended-jobs">
        {recommendedJobs.map((job, index) => (
          <JobCard key={`recommended-${index}`} job={job} />
        ))}
      </div>
    </div>
  );
};

export default JobSearch;

