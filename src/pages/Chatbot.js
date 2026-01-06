import { useState } from "react";

function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi 👋 I am your SmartNotes AI Tutor. Ask me anything!" }
  ]);
  const [text, setText] = useState("");

  function sendMessage() {
    if (!text.trim()) return;

    const userMsg = { sender: "user", text };
    const aiMsg = {
      sender: "ai",
      text: "This is a demo reply 😊. AI backend will be added in future."
    };

    setMessages([...messages, userMsg, aiMsg]);
    setText("");
  }

  return (
    <div style={container}>
      <h2>🤖 AI Doubt Solver</h2>

      <div style={chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...message,
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              background: msg.sender === "user" ? "#2575fc" : "#e6e6ff",
              color: msg.sender === "user" ? "white" : "black"
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={inputBox}>
        <input
          style={inputStyle}
          placeholder="Type your doubt..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button style={btn} onClick={sendMessage}>Send</button>
      </div>

      <p style={{ fontSize: 12, marginTop: 10 }}>
        * Demo chatbot (frontend only)
      </p>
    </div>
  );
}

/* STYLES */
const container = {
  padding: 30,
  maxWidth: 600,
  margin: "auto"
};

const chatBox = {
  height: 350,
  border: "1px solid #ccc",
  borderRadius: 10,
  padding: 15,
  display: "flex",
  flexDirection: "column",
  gap: 10,
  overflowY: "auto",
  background: "#fafaff"
};

const message = {
  maxWidth: "75%",
  padding: 10,
  borderRadius: 10,
  fontSize: 14
};

const inputBox = {
  display: "flex",
  marginTop: 10
};

const inputStyle = {
  flex: 1,
  padding: 10,
  borderRadius: "8px 0 0 8px",
  border: "1px solid #ccc"
};

const btn = {
  padding: "10px 15px",
  borderRadius: "0 8px 8px 0",
  border: "none",
  background: "#6a11cb",
  color: "white",
  cursor: "pointer"
};

export default Chatbot;
