import React, { useState } from "react";
import "./App.css";

function Form() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="container">
      <h2>Create an Account</h2>

      
      <label>Username:</label>
      <input
        className={username.length < 3 ? "error-input" : ""}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      {username.length < 3 && (
        <p className="error-text">
          Username must be at least 3 characters.
        </p>
      )}

      
      <label>Email:</label>
      <input
        className={!email.includes("@") ? "error-input" : ""}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {!email.includes("@") && (
        <p className="error-text">
          Please enter a valid email containing "@"
        </p>
      )}

      
      <label>Password:</label>
      <input
        type="password"
        className={password.length < 8 ? "error-input" : ""}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {password.length < 8 && (
        <p className="error-text">
          Password is too short ({password.length}/8 characters)
        </p>
      )}

      <button>Register</button>
    </div>
  );
}

export default Form;