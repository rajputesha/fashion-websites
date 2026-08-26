
import React, { useState, useRef, useEffect } from "react";
import "./Chatbot.css";
import axios from "axios";
import sound from "../assets/notification.mp3.wav";
import { FaComments, FaTimes } from "react-icons/fa";

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);

  const audioRef = useRef(null);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  const sendMessage = async () => {
    if (!input.trim() || typing) return;
    const userText = input;
    setInput("");

    const userMsg = { sender: "user", text: userText };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    try {
      const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api/chat";
      const res = await axios.post(API_URL, {
        message: userText,
      });
      setTimeout(() => {
        setTyping(false);
        let botMsg;
        if (res.data.reply && res.data.reply.includes("Dress")) {
          botMsg = {
            sender: "bot",type: "product",name: "Red Dress",img: "https://via.placeholder.com/150", };
        } else {
          botMsg = { sender: "bot", text: res.data.reply || "No response" };
        }

        setMessages((prev) => [...prev, botMsg]);
        if (audioRef.current) {
          audioRef.current.play().catch((err) => {
            console.log("Audio play blocked/failed:", err);
          });
        }
      }, 1000);

    } catch (err) {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error connecting to server. Please try again." },
      ]);
    }
  };

  return (
    <>
      {/* SOUND */}
      <audio ref={audioRef} src={sound} preload="auto" />

      {/* ICON */}
      <div className="chat-icon" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaComments />}
      </div>

      {/* CHATBOX */}
      {open && (
        <div className="chatbot">
          <div className="chat-header">Sky Garden Assistant</div>

          <div className="chatbox">
            {messages.map((msg, i) => (
              <div key={i}>
                {/* TEXT */}
                {msg.text && (
                  <div className={msg.sender}>{msg.text}</div>
                )}

                {/* PRODUCT CARD */}
                {msg.type === "product" && (
                  <div className="product-card">
                    <img src={msg.img} alt="Product" />
                    <p>{msg.name}</p>
                    <button>View Product</button>
                  </div>
                )}
              </div>
            ))}

            {/* TYPING INDICATOR */}
            {typing && (
              <div className="bot typing">
                Typing...
              </div>
            )}

            {/* Scroll anchor target */}
            <div ref={chatEndRef} />
          </div>

          <div className="chat-input">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              disabled={typing} // Typing ke waqt input disable rahega
            />
            <button onClick={sendMessage} disabled={typing}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;