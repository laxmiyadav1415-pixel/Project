/*const About = () => {
  return (
    <div className="min-h-screen px-10 py-16 
    bg-gradient-to-br from-black via-[#0f172a] to-purple-900 text-white">

      <h1 className="text-5xl font-bold text-center mb-6">
        About IntellioBot
      </h1>

      <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
        IntellioBot is an AI chatbot designed to provide smart, fast,
        and personalized responses. It helps users learn, create,
        and solve problems effortlessly.
      </p>

      {/* Sections */ /*
      <div className="grid md:grid-cols-2 gap-10">

        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-700 to-black">
          <h2 className="text-2xl font-semibold mb-4">🚀 Our Vision</h2>
          <p className="text-gray-400">
            To make AI accessible and useful for everyone.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-700 to-black">
          <h2 className="text-2xl font-semibold mb-4">⚙️ Tech Stack</h2>
          <ul className="text-gray-400 space-y-2">
            <li>• React.js</li>
            <li>• Node.js</li>
            <li>• MongoDB</li>
            <li>• AI APIs</li>
          </ul>
        </div>

      </div>

      {/* Footer Note */ /*
      <div className="text-center mt-16 text-gray-400">
        Built with ❤️ using modern web technologies
      </div>

    </div>
  );
};

export default About; */

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-10 py-16 
        bg-gradient-to-br from-black via-[#0f172a] to-purple-900 text-white
    ">

      {/* 🌌 Glow Background */}
      <div className="absolute w-[400px] h-[400px] bg-purple-600 opacity-30 blur-[120px] top-[-50px] left-[-50px]" />
      <div className="absolute w-[400px] h-[400px] bg-blue-600 opacity-30 blur-[120px] bottom-[-50px] right-[-50px]" />

      {/* 🔥 HERO */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          About Our AI 🚀
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          We are building intelligent systems that make learning, coding, and creativity easier using Artificial Intelligence.
        </p>
      </motion.div>

      {/* 💡 MISSION + VISION */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        <motion.div whileHover={{ scale: 1.05 }}
          className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-semibold mb-3">🎯 Our Mission</h2>
          <p className="text-gray-300 text-sm">
            Our mission is to simplify technology using AI and make it accessible for everyone — students, developers, and creators.
          </p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }}
          className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-semibold mb-3">🌍 Our Vision</h2>
          <p className="text-gray-300 text-sm">
            We aim to build a future where AI becomes a daily assistant — helping people learn faster, work smarter, and create better.
          </p>
        </motion.div>
      </div>

      {/* 🧠 WHAT IS THIS PROJECT */}
      <div className="mb-20 text-center">
        <h2 className="text-3xl font-bold mb-6">What is This Platform? 🤖</h2>

        <p className="text-gray-300 max-w-3xl mx-auto">
          This AI platform allows users to chat with intelligent models, generate content, write code, and explore modern AI tools. 
          It combines powerful backend APIs with a modern frontend to deliver a smooth and smart user experience.
        </p>
      </div>

      {/* ⚙️ FEATURES */}
      <div className="grid md:grid-cols-3 gap-6 mb-20">
        {[
          "AI Chat System",
          "Code Generation",
          "Modern UI/UX",
          "Fast API Integration",
          "Secure Authentication",
          "Real-time Responses"
        ].map((feature, i) => (
          <motion.div key={i} whileHover={{ scale: 1.05 }}
            className="bg-white/10 p-6 rounded-xl backdrop-blur-lg">
            <h3 className="font-semibold">{feature}</h3>
          </motion.div>
        ))}
      </div>

      {/* 👩‍💻 ABOUT YOU (optional but powerful) */}
      <div className="text-center mb-20">
        <h2 className="text-3xl font-bold mb-4">Creator 👩‍💻</h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          This project is built by a passionate developer aiming to create impactful AI-based solutions and improve technical and problem-solving skills.
        </p>
      </div>

      {/* 🚀 CTA */}
      <div className="text-center">
        <button
          onClick={() => navigate("/chat")}
          className="bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-3 rounded-full hover:scale-110 transition"
        >
          Try AI Now 🚀
        </button>
      </div>

    </div>
  );
}