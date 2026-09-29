import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function ProgressChart() {
  const [username, setUsername] = useState("");
  const [data, setData] = useState([]);

  const fetchProgress = () => {
    fetch(`http://127.0.0.1:8000/api/progress/${username}`)
      .then(res => res.json())
      .then(json => {
        const formatted = json.entries.map((entry, i) => ({
          day: `Day ${i + 1}`,
          score: entry.score
        }));
        setData(formatted);
      });
  };

  return (
    <div>
      <h2>Your Progress</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={fetchProgress}>View Progress</button>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="score" fill="#4caf50" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ProgressChart;
