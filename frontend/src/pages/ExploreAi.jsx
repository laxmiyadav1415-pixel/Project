
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

export default function Explore() {
  const { chats, selectedChat, setSelectedChat } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-10 py-16 
        bg-gradient-to-br from-black via-[#0f172a] to-purple-900 text-white
        ">

      {/* 🔥 HERO */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">
          Explore AI World 🚀
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Artificial Intelligence is transforming the way we learn, work, and build technology. 
          Discover powerful AI tools, features, and your own conversations.
        </p>
      </div>

      {/* 💡 AI FEATURES */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {[
          {
            title: "Smart Conversations",
            desc: "Chat with AI to get instant answers, solve doubts, and generate ideas."
          },
          {
            title: "Code Generation",
            desc: "Generate code in multiple languages like Java, Python, and JavaScript."
          },
          {
            title: "Content Creation",
            desc: "Create blogs, captions, stories, and more using AI instantly."
          },
          {
            title: "Learning Assistant",
            desc: "Understand complex topics in simple language."
          },
          {
            title: "24/7 Availability",
            desc: "AI is always available to help you anytime."
          },
          {
            title: "Fast & Accurate",
            desc: "Get quick and reliable responses within seconds."
          }
        ].map((item, i) => (
          <div key={i} className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-300">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* 🧠 HOW AI WORKS */}
      <div className="mb-20 text-center">
        <h2 className="text-3xl font-bold mb-6">How AI Works 🧠</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: "1. Data", desc: "AI learns from huge data sets." },
            { step: "2. Training", desc: "Models are trained using algorithms." },
            { step: "3. Prediction", desc: "AI gives output based on patterns." },
          ].map((item, i) => (
            <div key={i} className="bg-white/10 p-6 rounded-xl backdrop-blur-lg">
              <h3 className="text-xl font-semibold">{item.step}</h3>
              <p className="text-gray-300 text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🧠 POPULAR AI TOOLS (DETAILED) */}
<div className="mb-20">
  <h2 className="text-3xl font-bold mb-8 text-center">
    Popular AI Tools 🔥
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

    {/* ChatGPT */}
    <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg hover:scale-105 transition">
      <h3 className="text-xl font-semibold mb-2">ChatGPT</h3>
      <p className="text-sm text-gray-300 mb-2">
        <b>Created by:</b> OpenAI <br/>
        <b>Launched:</b> 2022 <br/>
        <b>Why:</b> To make AI conversations easy and helpful for everyone.
      </p>
      <p className="text-gray-300 text-sm">
        <b>Use:</b> Chatting, coding, writing, learning, problem-solving.
      </p>
      <a href="https://chat.openai.com" target="_blank"
        className="text-blue-400 text-sm mt-2 inline-block hover:underline">
        Visit Website →
      </a>
    </div>

    {/* Midjourney */}
    <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold mb-2">Midjourney</h3>
      <p className="text-sm text-gray-300 mb-2">
        <b>Created by:</b> Midjourney Inc. <br/>
        <b>Launched:</b> 2022 <br/>
        <b>Why:</b> To generate high-quality AI art from text prompts.
      </p>
      <p className="text-gray-300 text-sm">
        <b>Use:</b> Image generation, digital art, creative designs.
      </p>
      <a href="https://www.midjourney.com" target="_blank"
        className="text-blue-400 text-sm mt-2 inline-block">
        Visit Website →
      </a>
    </div>

    {/* DALL-E */}
    <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold mb-2">DALL·E</h3>
      <p className="text-sm text-gray-300 mb-2">
        <b>Created by:</b> OpenAI <br/>
        <b>Launched:</b> 2021 <br/>
        <b>Why:</b> To create images from text descriptions.
      </p>
      <p className="text-gray-300 text-sm">
        <b>Use:</b> Image creation, marketing visuals, creativity.
      </p>
      <a href="https://openai.com/dall-e" target="_blank"
        className="text-blue-400 text-sm mt-2 inline-block">
        Visit Website →
      </a>
    </div>

    {/* GitHub Copilot */}
    <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold mb-2">GitHub Copilot</h3>
      <p className="text-sm text-gray-300 mb-2">
        <b>Created by:</b> GitHub & OpenAI <br/>
        <b>Launched:</b> 2021 <br/>
        <b>Why:</b> To help developers write code faster.
      </p>
      <p className="text-gray-300 text-sm">
        <b>Use:</b> Code suggestions, auto-complete, debugging.
      </p>
      <a href="https://github.com/features/copilot" target="_blank"
        className="text-blue-400 text-sm mt-2 inline-block">
        Visit Website →
      </a>
    </div>

    {/* Notion AI */}
    <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold mb-2">Notion AI</h3>
      <p className="text-sm text-gray-300 mb-2">
        <b>Created by:</b> Notion <br/>
        <b>Launched:</b> 2023 <br/>
        <b>Why:</b> To improve productivity and writing workflows.
      </p>
      <p className="text-gray-300 text-sm">
        <b>Use:</b> Notes, summaries, task management, writing.
      </p>
      <a href="https://www.notion.so/product/ai" target="_blank"
        className="text-blue-400 text-sm mt-2 inline-block">
        Visit Website →
      </a>
    </div>

    {/* Runway ML */}
    <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg">
      <h3 className="text-xl font-semibold mb-2">Runway ML</h3>
      <p className="text-sm text-gray-300 mb-2">
        <b>Created by:</b> Runway <br/>
        <b>Launched:</b> 2018 <br/>
        <b>Why:</b> To make AI video editing and creation accessible.
      </p>
      <p className="text-gray-300 text-sm">
        <b>Use:</b> Video editing, AI filmmaking, VFX.
      </p>
      <a href="https://runwayml.com" target="_blank"
        className="text-blue-400 text-sm mt-2 inline-block">
        Visit Website →
      </a>
    </div>

  </div>
</div>

      {/* 📜 CHAT HISTORY (Your existing part improved) */}
    {/*  <div className="grid gap-6 lg:grid-cols-[300px_1fr]">

        {/* SIDEBAR */}
    {/*}    <aside className="bg-white/10 p-4 rounded-2xl backdrop-blur-lg">
          <h2 className="text-lg font-semibold mb-3">Your Chats</h2>

          {chats.length === 0 ? (
            <p className="text-gray-400">No chats yet</p>
          ) : (
            chats.map((chat) => (
              <button
                key={chat._id}
                onClick={() => setSelectedChat(chat)}
                className={`w-full text-left p-3 rounded-lg mb-2 ${
                  selectedChat?._id === chat._id
                    ? "bg-purple-600"
                    : "bg-white/5 hover:bg-white/10"
                }`}
              >
                {chat.name || "Chat"}
              </button>
            ))
          )}
        </aside> */}

        {/* CHAT VIEW */}
      {/* <section className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg">
          {selectedChat ? (
            <div>
              <h2 className="text-2xl mb-4">{selectedChat.name}</h2>

              {selectedChat.messages.map((msg, i) => (
                <div key={i} className="mb-3">
                  <p className="text-sm text-gray-400">
                    {msg.role === "assistant" ? "AI" : "You"}
                  </p>
                  <p>{msg.content}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center">
              Select a chat to view messages
            </p>
          )}
        </section>
      </div>*/}

      {/* 🚀 CTA */}
      <div className="text-center mt-16">
        <button
          onClick={() => navigate("/chat")}
          className="bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-3 rounded-full hover:scale-105 transition"
        >
          Start Chatting Now
        </button>
      </div>

    </div>
  );
}