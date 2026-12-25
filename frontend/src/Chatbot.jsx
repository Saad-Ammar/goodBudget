import "./Chatbot.css";
import { useState, useEffect } from "react";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState(() => {
    return JSON.parse(localStorage.getItem("messages") || "[]");
  });
  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  function sendMessage() {
    if (message.trim() === "") {
      return;
    }
    const userMessage = message;

    setMessages((prev) => [
  ...prev,
  { message: userMessage, role: "user" },
]);

    setMessage("");
    setIsTyping(true);
    fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMessage,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        console.log("Old messages:", messages);
        console.log("User message:", message);
        setIsTyping(false);
        console.log("AI response:", result.message);
  setMessages((prev) => [
  ...prev,
  { message: result.message, role: "assistant" },
]);
        setMessage("");
      })
      .catch((error) => {
        setIsTyping(false);
        console.log(error.message);
      });
  }
function getChatHistory() {
    fetch("/chat-history")
        .then((response) => response.json())
        .then((result) => {
              console.log("Messages:", result.messages);
console.log("First Message:", result.messages[0]);
            setMessages(result.messages);
        })
        .catch((error) => {
            console.log(error.message);
        });
}

useEffect(() => {
    getChatHistory();
}, []);
  return (
    <>
      <div id="chat_div">
        <div className="chatbot-page">
          <div className="chatbot-container">
            <div className="chatbot-heading">
              <h2>Goodbudget Assistant</h2>
              <p>Ask anything about your budget!</p>
            </div>

            <div className="chat-area">
              {messages.map((msg, index) => (
                <div
                  className={
                    msg.role === "user" ? "user-message" : "ai-message"
                  }
                  key={index}
                  onClick={() => {
                    setSelectedIndex(index);
                    setShowPopup(true);
                  }}
                >
                  {msg.message}
                </div>
              ))}
              {isTyping && (
                <div className="ai-message typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              )}
            </div>

            <div className="chat-input">
              <input
                type="text"
                placeholder="Ask something about your budget..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
              />
              <button onClick={sendMessage}>➤</button>
            </div>
          </div>
        </div>
        {showPopup && (
          <div className="popup_chatbot" onClick={() => setShowPopup(false)}>
            <div
              className="popup_content"
              onClick={(event) => event.stopPropagation()}
            >
              <h3>Delete Message?</h3>
              <p>Are you sure you want to delete this message?</p>
              <button onClick={() => setShowPopup(false)} id="chatbot_cancel">
                Cancel
              </button>

              <button
                onClick={() => {
                  setMessages(messages.filter((_, i) => i !== selectedIndex));
                  setShowPopup(false);
                }}
                id="chatbot_delete"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Chatbot;
