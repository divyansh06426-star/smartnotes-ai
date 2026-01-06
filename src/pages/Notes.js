import { useLocation } from "react-router-dom";
import { useState } from "react";

function Notes() {
  const { state } = useLocation();
  const user = localStorage.getItem("user");
  const [progress, setProgress] = useState(
    Number(localStorage.getItem("progress")) || 0
  );

  function markComplete() {
    const newProgress = Math.min(progress + 20, 100);
    setProgress(newProgress);
    localStorage.setItem("progress", newProgress);
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>📘 Notes</h1>
      <p><b>Student:</b> {user}</p>
      <p><b>Class:</b> {state.class}</p>
      <p><b>Subject:</b> {state.subject}</p>
      <p><b>Chapter:</b> {state.chapter}</p>

      <div style={noteBox}>
        <ul>
          <li>Short explanations</li>
          <li>Exam-focused points</li>
          <li>Easy language</li>
        </ul>
      </div>

      <h3>Progress</h3>
      <div style={progressBar}>
        <div style={{ ...progressFill, width: `${progress}%` }}></div>
      </div>
      <p>{progress}% Completed</p>

      <button onClick={markComplete}>Mark Chapter Complete ✅</button>
    </div>
  );
}

const noteBox = {
  background: "#f9f9ff",
  padding: 20,
  borderRadius: 10,
  marginTop: 15
};

const progressBar = {
  height: 15,
  width: "100%",
  background: "#ddd",
  borderRadius: 10,
  marginTop: 10
};

const progressFill = {
  height: "100%",
  background: "#6a11cb",
  borderRadius: 10
};

export default Notes;
