import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const formatDate = (value) =>
  new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

export default function ChatHistory() {
  const { chats, selectedChat, setSelectedChat } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-10 py-16 
    bg-gradient-to-br from-black via-[#0f172a] to-purple-900 text-white 
    min-h-screen px-6 lg:px-20 py-10 text-black dark:text-white">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-purple-600 dark:text-purple-300 mb-2">
            Chat History
          </p>
          <h1 className="text-4xl font-bold">Your saved conversations</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2 max-w-2xl">
            Review previous chats, open a conversation, and continue from where you left off.
          </p>
        </div>

        <button
          onClick={() => navigate("/chat")}
          className="inline-flex items-center justify-center rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 hover:bg-purple-500 transition"
        >
          Back to Chat
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-4 rounded-3xl border border-black/10 bg-white/80 p-4 shadow-xl shadow-black/5 dark:border-white/10 dark:bg-black/50 dark:shadow-white/5">
          <h2 className="text-lg font-semibold mb-3">Conversations</h2>

          {chats.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No chat history available yet.
            </p>
          ) : (
            chats.map((chat) => (
              <button
                key={chat._id}
                onClick={() => setSelectedChat(chat)}
                className={`w-full text-left rounded-2xl px-4 py-3 transition ${
                  selectedChat?._id === chat._id
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 text-gray-800 hover:bg-purple-100 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">{chat.name || "Chat"}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatDate(chat.updatedAt || chat.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 overflow-hidden text-ellipsis">
                  {chat.messages?.[chat.messages.length - 1]?.content || "No messages yet."}
                </p>
              </button>
            ))
          )}
        </aside>

        <section className="rounded-3xl border border-black/10 bg-white/80 p-6 shadow-xl shadow-black/5 dark:border-white/10 dark:bg-black/50 dark:shadow-white/5">
          {selectedChat ? (
            <>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-sm text-purple-600 dark:text-purple-300 uppercase tracking-[0.2em]">
                    Current conversation
                  </p>
                  <h2 className="text-2xl font-semibold">{selectedChat.name || "Untitled chat"}</h2>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(selectedChat.updatedAt || selectedChat.createdAt)}
                </span>
              </div>

              <div className="space-y-4">
                {selectedChat.messages?.map((message, index) => (
                  <div
                    key={index}
                    className={`rounded-3xl p-4 ${
                      message.role === "assistant"
                        ? "bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white"
                        : "bg-purple-50 text-slate-900 dark:bg-purple-900/50 dark:text-white"
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400 mb-1">
                      {message.role === "assistant" ? "Assistant" : "You"}
                    </p>
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-gray-100 text-gray-600 dark:border-gray-700 dark:bg-white/5 dark:text-gray-300">
              <p className="text-lg font-semibold mb-2">No conversation selected</p>
              <p className="text-sm">Select a chat from the history list to review your past messages.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
