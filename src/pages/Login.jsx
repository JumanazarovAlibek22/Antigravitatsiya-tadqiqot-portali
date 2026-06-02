// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../utils/auth";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    try {
      login(username, password);
      // Redirect directly to the Admin Dashboard upon successful login
      navigate("/admin");
    } catch (err) {
      setError("Foydalanuvchi nomi yoki parol noto'g'ri!");
    }
  };

  return (
    <>
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>
      
      <div className="center-card glass">
        <h1>ANTIGRAVITATSIYA</h1>
        <div className="subtitle">Tadqiqot Portali Tizimi</div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label className="input-label" htmlFor="username">Login</label>
            <input
              id="username"
              type="text"
              placeholder="Foydalanuvchi nomi..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="off"
            />
          </div>
          
          <div className="input-group">
            <label className="input-label" htmlFor="password">Kalit So'z</label>
            <input
              id="password"
              type="password"
              placeholder="Parol..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn primary" style={{ marginTop: "0.5rem" }}>
            Tizimga Kirish
          </button>
        </form>
        
        {error && <div className="error-message">{error}</div>}
      </div>
    </>
  );
}
