import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyChats } from "../assets/assets";

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // ✅ NEW FEATURE STATES (added)
  const [messages, setMessages] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // ✅ New Chat Fix (IMPORTANT)
  const newChat = () => {
    setMessages([]);
    setSelectedChat(null);
    localStorage.removeItem("chatMessages"); // reset storage also
  };

  // ✅ Toggle Sidebar
  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  // guest system
  const getGuestUsage = () => {
    const data = JSON.parse(localStorage.getItem("guestData")) || {
      count: 0,
      date: new Date().toDateString(),
    };

    if (data.date !== new Date().toDateString()) {
      localStorage.setItem(
        "guestData",
        JSON.stringify({ count: 0, date: new Date().toDateString() })
      );
      return 0;
    }

    return data.count;
  };

  const increaseGuestUsage = () => {
    const data = JSON.parse(localStorage.getItem("guestData")) || {
      count: 0,
      date: new Date().toDateString(),
    };

    data.count += 1;
    localStorage.setItem("guestData", JSON.stringify(data));
    return data.count;
  };

  // theme
  // theme
useEffect(() => {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.body.style.backgroundColor = theme === "dark" ? "#000" : "#fff"; // ✅ ADD
  document.body.style.color = theme === "dark" ? "#fff" : "#000"; // ✅ ADD
  localStorage.setItem("theme", theme);
}, [theme]);

  // load chats
  useEffect(() => {
    setChats(dummyChats);
    setSelectedChat(dummyChats[0]);
  }, []);

  const value = {
    navigate,
    user,
    setUser,
    chats,
    setChats,
    selectedChat,
    setSelectedChat,
    theme,
    setTheme,
    getGuestUsage,
    increaseGuestUsage,

    // ✅ NEW ADD
    messages,
    setMessages,
    newChat,
    sidebarOpen,
    toggleSidebar,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);