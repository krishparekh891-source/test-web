import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>ProgressPulse</h3>
      </div>
      <ul className="sidebar-nav">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/timetable">Daily Timetable</Link></li>
        <li><Link to="/exercise-plan">Exercise Plan</Link></li>
        <li><Link to="/diet-plan">Diet Plan</Link></li>
        <li><Link to="/water-tracker">Water Intake</Link></li>
        <li><Link to="/sleep-tracker">Sleep & Recovery</Link></li>
        <li><Link to="/progress">Progress & Analytics</Link></li>
        <li><Link to="/challenges">Challenges</Link></li>
        <li><Link to="/wellness">Mental Wellness</Link></li>
        <li><Link to="/profile">Profile</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
