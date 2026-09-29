import React, { useState } from "react";

function ProfileForm() {
  const [profile, setProfile] = useState({
    username: "",
    diet: "omnivore",
    transport: "car",
    energy_usage: "high"
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    fetch("http://127.0.0.1:8000/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile)
    })
      .then(res => res.json())
      .then(data => alert(data.message));
  };

  return (
    <div>
      <h2>Create Your Profile</h2>
      <input name="username" placeholder="Username" value={profile.username} onChange={handleChange} />
      <select name="diet" value={profile.diet} onChange={handleChange}>
        <option value="omnivore">Omnivore</option>
        <option value="vegetarian">Vegetarian</option>
      </select>
      <select name="transport" value={profile.transport} onChange={handleChange}>
        <option value="car">Car</option>
        <option value="bike">Bike</option>
        <option value="public">Public Transport</option>
      </select>
      <select name="energy_usage" value={profile.energy_usage} onChange={handleChange}>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button onClick={handleSubmit}>Save Profile</button>
    </div>
  );
}

export default ProfileForm;
