import { useState, useRef, useEffect } from "react";
import "../styles/ParentPortalChat.css";

/* ─── AVATAR COMPONENT ───────────────────────────── */
function Avatar({ initials, color, size = 40, online }) {
  const dotSize = Math.round(size * 0.28);
  return (
    <div className="av">
      <div
        className="av-circle"
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.34),
          background: `linear-gradient(135deg, ${color || '#6366f1'}bb, ${color || '#6366f1'})`,
          boxShadow: `0 2px 8px ${color}40`,
        }}
      >
        {initials}
      </div>
      {online !== undefined && (
        <div
          className={`av-dot ${online ? "on" : "off"}`}
          style={{ width: dotSize, height: dotSize }}
        />
      )}
    </div>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────── */
export default function ParentPortalChat() {
  const [contacts, setContacts] = useState([]); // Loaded from healthworker_login
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  const parentId = localStorage.getItem("parentId"); // Current Logged in Parent

  // 1. Fetch Health Workers (Sidebar)
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/parent/health-workers`);
        const data = await res.json();
        if (data.success) {
          // Map backend data to UI format
          const formatted = data.workers.map(w => ({
            id: w.id_no,
            name: w.fullName || w.username,
            specialty: w.role === "health_worker" ? "Staff" : w.role,
            initials: (w.fullName || w.username).split(' ').map(n => n[0]).join('').toUpperCase(),
            color: "#6366f1", // Default color
            online: true 
          }));
          setContacts(formatted);
          if (formatted.length > 0) setSelectedWorker(formatted[0]);
        }
      } catch (err) {
        console.error("Error fetching workers:", err);
      }
    };
    fetchWorkers();
  }, []);

  // 2. Fetch Messages for selected conversation
  useEffect(() => {
    if (!selectedWorker || !parentId) return;

    const fetchChatHistory = async () => {
  if (!selectedWorker || !parentId) return;

  try {
    const res = await fetch(`${process.env.REACT_APP_API_URL}/parent/messages/${parentId}/${selectedWorker.id}`);
    const data = await res.json();
    
    if (data.success) {
      // INCLUDE THE LOGIC HERE:
      const formattedMsgs = data.messages.map(m => ({
        id: m._id,
        
        // This line determines if the bubble goes to the RIGHT (user) or LEFT (doctor)
        from: m.senderId === parentId ? "user" : "doctor", 
        
        text: m.text,
        time: new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        timestamp: m.timestamp
      }));
      
      setMessages(formattedMsgs);
    }
  } catch (err) {
    console.error("Fetch error:", err);
  }
};

    fetchChatHistory();
    const interval = setInterval(fetchChatHistory, 5000); // Polling for new messages
    return () => clearInterval(interval);
  }, [selectedWorker, parentId]);

  /* auto-scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  /* send a message */
 /* Inside ParentPortalChat.js */

/* Update only the 'send' function inside ParentPortalChat.js */
const send = async () => {
  const trimmed = text.trim();
  if (!trimmed || !selectedWorker || !parentId) return;

  const payload = {
    // FIX: Use the worker's ID as the conversation room
    conversationId: selectedWorker.id, 
    senderId: parentId,   
    text: trimmed,
    timestamp: new Date().toISOString()
  };

  try {
    const res = await fetch(`${process.env.REACT_APP_API_URL}/parent/send-message`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      setText("");
      // Local update for instant feedback (optional but recommended)
      setMessages(prev => [...prev, {
        id: Date.now(),
        from: "user",
        text: trimmed,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  } catch (err) {
    console.error("Failed to send:", err);
  }
};

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div className="portal-root">
      <nav className="portal-nav">
        <div className="nav-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <div>
          <div className="nav-brand">Parent Portal</div>
          <div className="nav-tagline">Healthcare Communications</div>
        </div>
      </nav>

      <div className="portal-body">
        {/* ══ LEFT: MESSAGE LIST ══ */}
        <aside className="msg-list-panel">
          <div className="msg-list-header">
            <div className="msg-list-title">Messages</div>
            <div className="msg-list-sub">Chat with PHC workers</div>
          </div>

          <div className="msg-list-scroll">
            {contacts.map((c) => (
              <div
                key={c.id}
                className={`contact-row ${selectedWorker?.id === c.id ? "selected" : ""}`}
                onClick={() => setSelectedWorker(c)}
              >
                <Avatar initials={c.initials} color={c.color} size={44} online={c.online} />
                <div className="contact-info">
                  <div className="contact-specialty">{c.specialty}</div>
                  <div className="contact-name">{c.name}</div>
                  <div className="contact-preview">ID: {c.id}</div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* ══ RIGHT: ACTIVE CHAT ══ */}
        <section className="chat-panel">
          {selectedWorker ? (
            <>
              <div className="chat-header">
                <Avatar
                  initials={selectedWorker.initials}
                  color={selectedWorker.color}
                  size={42}
                  online={selectedWorker.online}
                />
                <div className="chat-header-info">
                  <div className="chat-header-name">{selectedWorker.name}</div>
                  <div className="chat-header-role">
                    {selectedWorker.online ? "● Online · " : "○ Offline · "}
                    {selectedWorker.specialty}
                  </div>
                </div>
                
              </div>

              <div className="messages-area">
                {messages.map((msg) => (
                  <div key={msg.id} className={`msg-row from-${msg.from}`}>
                    {msg.from === "doctor" && (
                      <Avatar initials={selectedWorker.initials} color={selectedWorker.color} size={34} />
                    )}
                    <div className={`bubble from-${msg.from}`}>
                      {msg.text}
                      <span className="bubble-time">{msg.time}</span>
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              <div className="input-bar">
                <button className="attach-btn">📎</button>
                <input
                  className="msg-input"
                  placeholder="Type your message..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={onKey}
                />
                <button className="send-btn" onClick={send}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </>
          ) : (
            <div className="empty-chat">Select a health worker to start chatting</div>
          )}
        </section>
      </div>
    </div>
  );
}