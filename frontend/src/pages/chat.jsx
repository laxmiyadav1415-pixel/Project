
import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import ChatHeader from "../components/ChatHeader";
import { useAppContext } from "../context/AppContext";
/*
export default function Chat() {
  const { sidebarOpen } = useAppContext();

  return (
    <div className="flex min-h-screen px-10 py-16 
      bg-gradient-to-br from-black via-[#0f172a] to-purple-900 text-white
      h-screen w-screen overflow-hidden bg-transparent text-black dark:text-white">
      
      {/* SIDEBAR */ /*
      <Sidebar isMenuOpen={sidebarOpen} />

      {/* MAIN AREA */ /*
      <div className="flex flex-col flex-1 h-full">

        {/* HEADER */ /*
        <ChatHeader />

        {/* CHAT */ /*
        <div className="flex-1 overflow-hidden">
          <ChatBox />
        </div>

      </div>
    </div>
  );
}   */

  export default function Chat() {
  const { sidebarOpen } = useAppContext();

  return (
    <div className="flex min-h-screen px-10 py-16 
      bg-gradient-to-br from-black via-[#0f172a] to-purple-900 
      text-white h-screen w-screen overflow-hidden">
      
      {/* SIDEBAR */}
      <Sidebar isMenuOpen={sidebarOpen} />

      {/* MAIN AREA */}
      <div className="flex flex-col flex-1 h-full">

        {/* HEADER */}
        <ChatHeader />

        {/* CHAT */}
        <div className="flex-1 overflow-hidden">
          <ChatBox />
        </div>

      </div>
    </div>
  );
}