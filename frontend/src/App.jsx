import { Routes, Route, useLocation } from "react-router-dom";
import { useAppContext } from "./context/AppContext.jsx";

import Home from "./pages/Home";
import Explore from "./pages/ExploreAi";
import About from "./pages/About";
import Header from "./components/Header";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Chat from "./pages/Chat";
import ChatHistory from "./pages/ChatHistory";

import Community from "./pages/Community";
import Credits from "./pages/Credits";

export default function App() {
  const location = useLocation();
  const { theme } = useAppContext();

  return (
    <div className={`min-h-screen relative overflow-hidden ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"}`}>

      {/* 🌌 GLOBAL BACKGROUND */}
      <img
        src="/gradient.png"
        className="absolute top-0 right-0 opacity-60 -z-10"
      />

      <div className="absolute top-[20%] right-[-5%] w-[40rem] h-0 
      shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10" />

      {/* HEADER HIDE IN CHAT */}
      {location.pathname !== "/chat" && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/community" element={<Community />} />
        <Route path="/history" element={<ChatHistory />} />
        <Route path="/credits" element={<Credits />} />
      </Routes>
    </div>
  );
}