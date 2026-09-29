import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    diet: "",
    transport: "",
    energy_usage: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    const response = await fetch("http://127.0.0.1:8000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (response.ok) {
      alert("Signup successful. You can now login.");
      navigate("/login");
    } else {
      alert("Signup failed");
    }
  };

  return (
    <div>
      <h2>Signup</h2>
      <input
        name="username"
        placeholder="Username"
        onChange={handleChange}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />
      
      {/* Diet dropdown */}
      <label>Diet:</label>
      <select name="diet" value={form.diet} onChange={handleChange}>
        <option value="">Select Diet</option>
        <option value="Vegetarian">Vegetarian</option>
        <option value="Vegan">Vegan</option>
        <option value="Omnivore">Omnivore</option>
      </select>
      
      {/* Transport dropdown */}
      <label>Transport:</label>
      <select name="transport" value={form.transport} onChange={handleChange}>
        <option value="">Select Transport</option>
        <option value="Car">Car</option>
        <option value="Bus">Bus</option>
        <option value="Bike">Bike</option>
        <option value="Walk">Walk</option>
      </select>

      {/* Energy Usage dropdown */}
      <label>Energy Usage:</label>
      <select name="energy_usage" value={form.energy_usage} onChange={handleChange}>
        <option value="">Select Energy Usage</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button onClick={handleSignup}>Signup</button>
    </div>
  );
}

export default Signup;
