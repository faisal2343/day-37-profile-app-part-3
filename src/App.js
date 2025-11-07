import React, { useState } from 'react';
import './App.css';
import ProfileCard from './ProfileCard';

function App() {
  // Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const appStyle = {
    backgroundColor: darkMode ? '#121212' : '#f4f4f4',
    color: darkMode ? 'white' : 'black',
    minHeight: '100vh',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    padding: '40px'
  };

  return (
    <div style={appStyle}>
      <h1>Team Profiles</h1>
      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      <div className="card-container">
        <ProfileCard
          name="Faisal Shahzad"
          title="Frontend Developer"
          description="Passionate about creating interactive React apps."
          image="https://via.placeholder.com/150"
        />
        <ProfileCard
          name="mohsin khan"
          title="UI/UX Designer"
          description="Designs beautiful and user-centered interfaces."
          image="https://via.placeholder.com/150"
        />
        <ProfileCard
          name="Hanan shahzada"
          title="Backend Developer"
          description="Enjoys working with APIs and databases."
          image="https://via.placeholder.com/150"
        />
      </div>
    </div>
  );
}

export default App;

