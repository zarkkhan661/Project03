import React, { useState } from "react";

function ActionForm() {
  const [username, setUsername] = useState("");
  const [actions, setActions] = useState([]);

  const handleToggle = (action) => {
    setActions(prev =>
      prev.includes(action) ? prev.filter(a => a !== action) : [...prev, action]
    );
  };

  const handleSubmit = () => {
    fetch("http://127.0.0.1:8000/api/submit-actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, actions })
    })
      .then(res => res.json())
      .then(data => alert(`Score: ${data.score}`));
  };

  return (
    <div>
      <h2>Submit Your Daily Actions</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <div>
        <label><input type="checkbox" onChange={() => handleToggle("biked")} /> Biked</label>
        <label><input type="checkbox" onChange={() => handleToggle("meat-free")} /> Meat-Free</label>
        <label><input type="checkbox" onChange={() => handleToggle("saved energy")} /> Saved Energy</label>
      </div>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default ActionForm;
