import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Chapters from "./pages/Chapters";
import Navbar from "./components/Navbar";
import Notes from "./pages/Notes";
import Chatbot from "./pages/Chatbot";



function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chapters" element={<Chapters />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/chatbot" element={<Chatbot />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;

