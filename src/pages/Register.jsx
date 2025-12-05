import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/Dashboard.css";
import { Link } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMsg("Please enter email and password");
      return;
    }

    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));

    setMsg("Registration Successful!");

    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>Register</h2>
        {msg && <div className={`msg ${msg.includes("Successful") ? "success" : "error"}`}>{msg}</div>}
        <form onSubmit={handleRegister}>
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
          <button type="submit">Register</button>
        </form>
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
