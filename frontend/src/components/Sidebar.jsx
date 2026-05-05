import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { FaBars, FaGlobe, FaGem, FaHistory, FaMoon } from "react-icons/fa";

const Sidebar = ({ isMenuOpen }) => {
  const {
    newChat,
    sidebarOpen,
    toggleSidebar,
    chats,
    setSelectedChat,
    selectedChat,
    theme,
    setTheme,
    setUser
  } = useAppContext();

  const navigate = useNavigate();

  // ✅ FIX: search state added
  const [search, setSearch] = useState("");

  // ✅ FILTER LOGIC
  const filteredChats = chats.filter((chat) =>
    chat?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <div
      className={` transition-all duration-300 
      ${sidebarOpen ? "w-64" : "w-16"} 
      bg-white text-black 
      dark:bg-[#111] dark:text-white flex flex-col
      border-r dark:border-gray-800 rounded-tl-lg rounded-bl-lg` }
    >

      {/* Toggle */}
      <div className="p-4 cursor-pointer" onClick={toggleSidebar}>
        <FaBars size={20} />
      </div>

      {/* New Chat */}
      <div className="p-3">
        <button
          onClick={newChat}
          className="w-full bg-blue-500 p-2 rounded-lg hover:scale-105 transition"
        >
          {sidebarOpen ? "+ New Chat" : "+"}
        </button>
      </div>

      {/* SEARCH */}
      {sidebarOpen && (
        <div className="px-3">
          <p className="text-xs text-gray-400 mb-2">SEARCH CHATS</p>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full p-2 mb-3 rounded-lg 
            bg-gray-100 dark:bg-gray-900 outline-none text-sm"
          />
        </div>
      )}

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1">

        {filteredChats.length === 0 ? (
          sidebarOpen && (
            <p className="text-xs text-gray-400 text-center mt-5">
              No chats found
            </p>
          )
        ) : (
          filteredChats.map((chat, i) => (
            <div
              key={i}
              onClick={() => setSelectedChat(chat)}
              className={`p-2 rounded-lg cursor-pointer transition
              ${
                selectedChat === chat
                  ? "bg-purple-200 dark:bg-gray-700"
                  : "hover:bg-gray-200 dark:hover:bg-gray-800"
              }`}
            >
              {sidebarOpen ? chat.name : "💬"}
            </div>
          ))
        )}

      </div>

      {/* Bottom */}
      <div className="p-3 space-y-3  dark:border-gray-800">

        {/* Community */}
        <div
          onClick={() => navigate("/community")}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80"
        >
          <FaGlobe />
          {sidebarOpen && "Community"}
        </div>

        <div
          onClick={() => navigate("/history")}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80"
        >
          <FaHistory />
          {sidebarOpen && "History"}
        </div>

        {/* Credits */}
        <div
          onClick={() => navigate("/credits")}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80"
        >
          <FaGem />
          {sidebarOpen && "Credits"}
        </div>

        {/* Dark Mode */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaMoon />
            {sidebarOpen && <span>Dark</span>}
          </div>

          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          />
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="bg-red-500 w-full p-2 rounded hover:bg-red-600 transition"
        >
          {sidebarOpen ? "Logout" : "⎋"}
        </button>

      </div>
    </div>
  );
};

export default Sidebar;