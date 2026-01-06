function Dashboard() {
  const user = localStorage.getItem("user");
  const progress = Number(localStorage.getItem("progress")) || 0;

  return (
    <div style={{ padding: 30 }}>
      <h1>📊 Student Dashboard</h1>
      <p>Welcome, <b>{user}</b> 👋</p>

      {/* OVERALL PROGRESS */}
      <h3>Overall Progress</h3>
      <div style={progressBar}>
        <div style={{ ...progressFill, width: `${progress}%` }}></div>
      </div>
      <p>{progress}% Completed</p>

      {/* SUBJECT PROGRESS */}
      <h3 style={{ marginTop: 30 }}>Subject-wise Progress</h3>

      <div style={cardRow}>
        <ProgressCard subject="Science" percent={progress} />
        <ProgressCard subject="Maths" percent={Math.max(progress - 20, 0)} />
        <ProgressCard subject="English" percent={Math.max(progress - 40, 0)} />
      </div>
    </div>
  );
}

function ProgressCard({ subject, percent }) {
  return (
    <div style={card}>
      <h4>{subject}</h4>
      <div style={progressBar}>
        <div style={{ ...progressFill, width: `${percent}%` }}></div>
      </div>
      <p>{percent}% done</p>
    </div>
  );
}

/* STYLES */
const progressBar = {
  width: "100%",
  height: 15,
  background: "#ddd",
  borderRadius: 10,
  marginTop: 5
};

const progressFill = {
  height: "100%",
  background: "#6a11cb",
  borderRadius: 10
};

const cardRow = {
  display: "flex",
  gap: 20,
  flexWrap: "wrap"
};

const card = {
  padding: 20,
  width: 200,
  borderRadius: 15,
  background: "#f9f9ff",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

export default Dashboard;
