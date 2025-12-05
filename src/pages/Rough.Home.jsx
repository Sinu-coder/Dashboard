import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  // Protect page: if no user in localStorage, redirect to login
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
    }
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("user"); // remove user from localStorage
    navigate("/login"); // redirect to login page
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Home Page</h1>
      <p>You are logged in!</p>
      <button
        onClick={handleLogout}
        style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer" }}
      >
        Logout
      </button>
    </div>
  );
}

export default Home;
