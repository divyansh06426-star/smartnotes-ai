import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  function logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("email");
    localStorage.removeItem("progress");
    navigate("/login");
  }

  return (
    <div
      style={{
        padding: 15,
        background: "linear-gradient(90deg,#6a11cb,#2575fc)",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      {/* LEFT */}
      <div style={{ fontWeight: "bold", fontSize: 18 }}>
        SmartNotes AI
      </div>

      {/* RIGHT */}
      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/chapters" style={linkStyle}>Chapters</Link>
        <Link to="/quiz" style={linkStyle}>Quiz</Link>
        <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
        <Link to="/chatbot" style={linkStyle}>Chatbot</Link>


        {user ? (
          <>
            <span style={{ marginLeft: 15 }}>👤 {user}</span>
            <button onClick={logout} style={logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/signup" style={linkStyle}>Signup</Link>
          </>
        )}
      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  marginLeft: 15,
  textDecoration: "none",
  fontWeight: "bold"
};

const logoutBtn = {
  marginLeft: 10,
  padding: "6px 12px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontWeight: "bold"
};

export default Navbar;
