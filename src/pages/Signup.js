import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSignup() {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    // Save signup data (frontend demo)
    const userData = { name, email, password };
    localStorage.setItem("signupUser", JSON.stringify(userData));

    alert("Signup successful! Please login.");
    navigate("/login");
  }

  return (
    <div style={container}>
      <h2>Create Account</h2>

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

      <button style={btn} onClick={handleSignup}>
        Signup
      </button>

      <p style={{ fontSize: 12, marginTop: 10 }}>
        Already have an account? Login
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
  background: "#2575fc",
  color: "white",
  border: "none",
  borderRadius: 10,
  cursor: "pointer"
};

export default Signup;
