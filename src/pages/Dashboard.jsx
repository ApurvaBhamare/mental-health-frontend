import { useEffect, useState } from "react";
import { getDashboardStats } from "../api/dashboard";

export default function Dashboard() {

  const [stats, setStats] = useState({
    totalChats: 0,
    happy: 0,
    sad: 0,
    anxiety: 0,
    angry: 0,
    neutral: 0
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {

      const data = await getDashboardStats();

      setStats(data);

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h1>📊 Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "20px",
          marginTop: "30px"
        }}
      >

        <div style={card}>
          <h2>Total Chats 💬</h2>
          <h1>{stats.totalChats}</h1>
        </div>

        <div style={card}>
          <h2>😊 Happy</h2>
          <h1>{stats.happy}</h1>
        </div>

        <div style={card}>
          <h2>😢 Sad</h2>
          <h1>{stats.sad}</h1>
        </div>

        <div style={card}>
          <h2>😰 Anxiety</h2>
          <h1>{stats.anxiety}</h1>
        </div>

        <div style={card}>
          <h2>😡 Angry</h2>
          <h1>{stats.angry}</h1>
        </div>

        <div style={card}>
          <h2>😐 Neutral</h2>
          <h1>{stats.neutral}</h1>
        </div>

      </div>

    </div>

  );
}

const card = {
  background: "#fff",
  padding: "25px",
  borderRadius: "15px",
  boxShadow: "0 5px 15px rgba(0,0,0,.15)",
  textAlign: "center"
};