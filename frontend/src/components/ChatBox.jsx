import { useAppContext } from "../context/AppContext";
import React, { useState, useRef, useEffect } from "react";
import Message from "./Message";

const ChatBox = () => {

  const { selectedChat, messages, setMessages, setChats } = useAppContext();

  const [prompt, setPrompt] = useState("");
  const [file, setFile] = useState(null);
  const [typing, setTyping] = useState(false);

  const containerRef = useRef(null);

  // LOAD CHAT
  useEffect(() => {
    try {
      const saved = localStorage.getItem("chatMessages");
      if (saved) setMessages(JSON.parse(saved));
    } catch (e) {
      console.log("LocalStorage error");
    }
  }, []);

  // SAVE CHAT
  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  // SCROLL
  useEffect(() => {
    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  // 🎤 VOICE
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = (e) => {
      setPrompt(e.results[0][0].transcript);
    };

    recognition.start();
  };

  // ✅ FINAL SEND MESSAGE (REAL AI)
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!prompt && !file) return;

    const userMsg = {
      role: "user",
      content: file ? URL.createObjectURL(file) : prompt,
      type: file ? "image" : "text",
    };

    // show user message
    setMessages((prev) => [...prev, userMsg]);

    // store chat in sidebar
    if (prompt) {
      setChats((prev) => [
        { name: prompt.slice(0, 20) },
        ...prev,
      ]);
    }

    setTyping(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: prompt }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: data.reply || "No response 😢",
          type: "text",
        },
      ]);

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: "Server error 😢",
          type: "text",
        },
      ]);
    }

    setTyping(false);
    setPrompt("");
    setFile(null);
  };

  return (
    <div className="flex flex-col h-full ">

      {/* CHAT AREA */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-[#111] text-black dark:text-white "
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <img src="/background-removed-background-removed.png" className="w-40 mb-1 opacity-70" />
            <h3>Ask me Anything!</h3>
          </div>
        ) : (
          <>
            {messages.map((msg, i) => (
              <Message key={i} message={msg} />
            ))}

            {typing && (
              <p className="text-gray-400 text-sm mt-2">
                AI is typing...
              </p>
            )}
          </>
        )}
      </div>

      {/* INPUT */}
      <form
        onSubmit={sendMessage}
        className="p-3 dark:bg-[#111]  flex justify-center rounded-br-lg"
      >
        <div className="flex items-center gap-3 w-[90%] md:w-[60%]
        bg-gray-100 dark:bg-gray-900 px-4 py-2 rounded-full">

          {/* FILE */}
          <input
            type="file"
            hidden
            id="file"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <label htmlFor="file" className="cursor-pointer text-xl">
            ➕
          </label>

          {/* INPUT */}
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Message..."
            className="flex-1 bg-transparent outline-none text-black dark:text-white"
          />

          {/* MIC */}
          <button type="button" onClick={startVoice}>
            🎤
          </button>

          {/* SEND */}
          <button className="p-2 text-white ">
            ➤
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatBox;