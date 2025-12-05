import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/Dashboard.css";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const storedUser = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="page-container">
      <div className="card">
        <h2>Welcome, {storedUser?.email}!</h2>
        <p>You are logged in.</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Home;
