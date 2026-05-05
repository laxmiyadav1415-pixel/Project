import React from "react";

const Message = ({ message }) => {
  return (
    <div
      className={`my-2 flex ${
        message.role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      {message.type === "image" ? (
        <img
          src={message.content}
          className="max-w-xs rounded-lg"
        />
      ) : (
        <div
          className={`p-3 rounded-xl max-w-md ${
            message.role === "user"
              ? "bg-purple-700 text-white"
              : "bg-gray-200 dark:bg-gray-800 text-black dark:text-white"
          }`}
        >
          {message.content}
        </div>
      )}
    </div>
  );
};

export default Message;