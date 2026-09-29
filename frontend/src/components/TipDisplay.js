import React, { useEffect, useState } from "react";

function TipDisplay() {
  const [username, setUsername] = useState("");
  const [tips, setTips] = useState([]);

  const fetchTips = () => {
    fetch(`http://127.0.0.1:8000/api/tips/${username}`)
      .then(res => res.json())
      .then(data => setTips(data.tips || []));
  };

  return (
    <div>
      <h2>Daily Tips</h2>
      <input
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={fetchTips}>Get Tips</button>
      <ul>
        {tips.map((tip, idx) => (
          <li key={idx}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}

export default TipDisplay;
