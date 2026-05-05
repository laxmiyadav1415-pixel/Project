import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import {
  FaRobot
} from "react-icons/fa";
const ChatHeader = () => {
  const { user } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center p-3 bg-white/60 dark:bg-[#111] backdrop-blur text-black dark:text-white rounded-tr-lg">

      {/* LEFT LOGO */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-2 cursor-pointer"
      >
      <FaRobot className="w-9" />
        <h1 className="font-semibold text-black dark:text-white">IntellionBot</h1>
      </div>

    {/*  <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/history")}
          className="hidden sm:inline-flex px-3 py-1 rounded-full border border-gray-300 bg-white/80 text-sm font-medium text-black transition hover:bg-purple-100 dark:bg-gray-900 dark:text-white dark:border-gray-700"
        >
          History
        </button>
      </div> */}

      {/* RIGHT USER */}
      {user ? (
        <div
          onClick={() => navigate("/history")}
          className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center cursor-pointer text-lg font-semibold"
        >
          {user.name?.charAt(0).toUpperCase()}
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="px-2 py-1 text-white rounded-full"
        >
          Sign In
        </button>
      )}

    </div>
  );
};

export default ChatHeader;