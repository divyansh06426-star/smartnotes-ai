import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin() {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    // Save user data (frontend only)
    localStorage.setItem("user", name);
    localStorage.setItem("email", email);
    localStorage.setItem("progress", "0");

    navigate("/dashboard");
  }

  return (
    <div style={container}>
      <h2>Login to SmartNotes AI</h2>

      <input
        style={input}
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        style={input}
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        style={input}
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={btn} onClick={handleLogin}>
        Login
      </button>

      <p style={{ fontSize: 12, marginTop: 10 }}>
        * Demo login (no backend)
      </p>
    </div>
  );
}

/* STYLES */
const container = {
  padding: 30,
  maxWidth: 400,
  margin: "auto",
  marginTop: 60,
  borderRadius: 15,
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
};

const input = {
  width: "100%",
  padding: 10,
  marginTop: 10,
  borderRadius: 8,
  border: "1px solid #ccc"
};

const btn = {
  width: "100%",
  padding: 12,
  marginTop: 15,
  background: "#6a11cb",
  color: "white",
  border: "none",
  borderRadius: 10,
  cursor: "pointer"
};

export default Login;
