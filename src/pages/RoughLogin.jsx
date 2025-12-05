import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();  //This is used to move user to another page (like navigating to Login page).

  const handleRegister = (e) => {   //When the user clicks the Register button:This function runs.

    e.preventDefault();  //stops the form from refreshing the page

    // Save user to LocalStorage
    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user)); //localStorage.setItem() saves this object in the browser.
//  You create a JS object: { email: "the email user typed", password: "the password user typed" }
//JSON.stringify() converts object → string (required for localStorage).

    setMsg("Registration Successful!");

    setTimeout(() => {
    navigate("/login")
  }, 1000);

  };

  
  return (
    <div style={{ width: "300px", margin: "auto", marginTop: "40px" }}>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input 
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />
        <br/><br/>

        <input 
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />
        <br/><br/>

        <button type="submit">Register</button>
      </form>

      <p>{msg}</p>
    </div>
  );
}

export default Register;





