import { useNavigate } from "react-router-dom";
const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center min-h-screen px-10 
    bg-gradient-to-br from-black via-[#0f172a] to-purple-900 text-white">

      {/* LEFT */}
      <div className="max-w-xl">

        <div className="inline-block mb-4 px-4 py-1 rounded-full 
        bg-gradient-to-r from-purple-500 to-pink-500 text-sm">
          🚀 INTRODUCING
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Where Ideas <br /> Meet Intelligence
        </h1>

        <p className="text-gray-300 mb-8 text-lg">
          IntellioBot is your AI-powered assistant to help you learn, create,
          and solve problems instantly.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/login")}
            className="bg-white text-black px-6 py-3 rounded-full font-medium"
          >
            Get Started
          </button>
        </div>
      </div>
<div className="w-40"></div>
      {/* RIGHT */}
      <div className="hidden md:block">
        <img
          src="/chat-removebg-preview.png"
          alt="AI Robot"
          className="w-[400px] animate-pulse"
        />
      </div>

    </div>
  );
};

export default Home;