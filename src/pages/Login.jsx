import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/Dashboard.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setMsg("No user registered yet!");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      setMsg("Login Successful!");

      setTimeout(() => {
        navigate("/home");
      }, 1000);
    } else {
      setMsg("Invalid email or password");
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>Login</h2>
        {msg && <div className={`msg ${msg.includes("Successful") ? "success" : "error"}`}>{msg}</div>}
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
        <p>
          Don’t have an account? <a href="/">Register</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
