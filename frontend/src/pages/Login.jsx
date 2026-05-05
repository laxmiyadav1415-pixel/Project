import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        const message = data?.error || "Login failed";
        const needsSignup =
          res.status === 404 ||
          /not.*found|not.*registered|no.*user|user.*not.*found|user.*does not exist/i.test(
            message
          );

        if (needsSignup) {
          alert("User not found. Redirecting to sign up...");
          navigate("/signup");
          return;
        }

        alert(message);
        return;
      }

      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/chat");
    } catch (err) {
      console.log(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-10 py-16 
        bg-gradient-to-br from-black via-[#0f172a] to-purple-900 text-white
        flex flex-col lg:flex-row items-center justify-center min-h-screen relative overflow-hidden text-black dark:text-white">
        
      {/* 🌌 GLOBAL HERO BACKGROUND */}
      <img
        src="/gradient.png"
        className="main-bg flex items-center justify-center absolute top-0 right-0 opacity-60 -z-10"
      />

      <div className="absolute top-[20%] right-[-5%] w-[40rem] h-0 
      shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10" />

      <div className="hidden lg:flex flex-1 items-center justify-center px-6">
        <img
          src="/chat-removebg-preview.png"
          className="w-[420px] hover:scale-105 transition"
        />
      </div>

      {/* 💎 LOGIN CARD */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10">
        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl w-full max-w-md 
        shadow-2xl animate-fadeIn hover:scale-[1.02] transition border border-white/10">

        <h2 className="text-3xl mb-6 text-center font-semibold">
          Welcome Back 👋
        </h2>

        <input
          placeholder="Email"
          className="w-full p-3 mb-3 text-black rounded-lg outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 text-black rounded-lg outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 py-2 rounded-lg 
          hover:scale-105 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-4 text-sm text-center">
          New user?
          <span
            onClick={() => navigate("/signup")}
            className="text-blue-400 cursor-pointer ml-2 hover:underline"
          >
            Sign up
          </span>
        </p>

        </div>
      </div>
    </div>
  );
}