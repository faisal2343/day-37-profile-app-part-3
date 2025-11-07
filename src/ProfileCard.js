import React, { useState } from 'react';
import './App.css';

function ProfileCard({ name, title, description, image }) {
  const [followers, setFollowers] = useState(0);

  const handleFollow = () => {
    setFollowers(followers + 1);
  };

  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-image" />
      <h2>{name}</h2>
      <h4>{title}</h4>
      <p>{description}</p>
      <button className="profile-btn" onClick={handleFollow}>
        Follow ({followers})
      </button>
    </div>
  );
}

export default ProfileCard;
