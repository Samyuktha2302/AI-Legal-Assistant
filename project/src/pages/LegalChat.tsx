/*import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export function LegalChat() {
  const [user, setUser] = useState<any>(null);
  const [chats, setChats] = useState<any[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Get logged-in user ONCE
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    getUser();
  }, []);

  // ✅ Load chats after user is available
  useEffect(() => {
    if (user) fetchChats();
  }, [user]);

  const fetchChats = async () => {
    const { data, error } = await supabase
      .from("chats")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.log("Fetch chats error:", error);
      return;
    }

    setChats(data || []);
    if (data && data.length > 0) {
      setCurrentChatId(data[0].id);
    }
  };

  // ✅ Load messages when chat changes
  useEffect(() => {
    if (currentChatId) fetchMessages(currentChatId);
  }, [currentChatId]);

  const fetchMessages = async (chatId: string) => {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("chat_id", chatId)
      .order("created_at");

    if (error) {
      console.log("Fetch messages error:", error);
      return;
    }

    setMessages(data || []);
  };

  // ✅ Create new chat
  const createNewChat = async () => {
    if (!user) {
      alert("Login first");
      return;
    }

    const { data, error } = await supabase
      .from("chats")
      .insert([
        {
          title: "New Chat",
          user_id: user.id,
        },
      ])
      .select()
      .single();

    if (error) {
      console.log("Create chat error:", error);
      return;
    }

    setChats((prev) => [data, ...prev]);
    setCurrentChatId(data.id);
    setMessages([]);
  };

  // ✅ Send message
  const sendMessage = async () => {
    if (!input.trim() || !currentChatId || loading || !user) return;

    setLoading(true);
    const userMessage = input.trim();
    setInput("");

    try {
      // Save user message
      const { data: userMsg } = await supabase
        .from("messages")
        .insert([
          {
            chat_id: currentChatId,
            user_id: user.id,
            role: "user",
            content: userMessage,
          },
        ])
        .select()
        .single();

      if (userMsg) {
        setMessages((prev) => [...prev, userMsg]);
      }

      // ✅ Call Edge Function
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ message: userMessage }),
        }
      );

      if (!response.ok) {
        throw new Error("Edge function failed");
      }

      const result = await response.json();
      const aiText = result.response || "No response";

      // Save AI message
      const { data: aiMsg } = await supabase
        .from("messages")
        .insert([
          {
            chat_id: currentChatId,
            user_id: user.id,
            role: "assistant",
            content: aiText,
          },
        ])
        .select()
        .single();

      if (aiMsg) {
        setMessages((prev) => [...prev, aiMsg]);
      }
    } catch (err) {
      console.log("SendMessage error:", err);
    }

    setLoading(false);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* Sidebar */
      /*<div style={{ width: "250px", borderRight: "1px solid #ccc", padding: "10px" }}>
        <button onClick={createNewChat}>New Chat</button>

        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => setCurrentChatId(chat.id)}
            style={{
              padding: "8px",
              cursor: "pointer",
              background: currentChatId === chat.id ? "#eee" : "transparent",
            }}
          >
            {chat.title}
          </div>
        ))}
      </div>

      {/* Chat Area */
      /*<div style={{ flex: 1, padding: "20px", display: "flex", flexDirection: "column" }}>
        
        <div style={{ flex: 1, overflowY: "auto", border: "1px solid #ddd", padding: "10px" }}>
          {messages.length === 0 && <p>No messages yet</p>}

          {messages.map((msg) => (
            <div key={msg.id} style={{ marginBottom: "10px" }}>
              <b>{msg.role}:</b> {msg.content}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", marginTop: "10px" }}>
          <input
            style={{ flex: 1, padding: "10px" }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type message..."
          />
          <button onClick={sendMessage} disabled={loading}>
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}*/
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export function LegalChat() {
  const [user, setUser] = useState<any>(null);
  const [chats, setChats] = useState<any[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Get user
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    getUser();
  }, []);

  // Load chats
  useEffect(() => {
    if (user) fetchChats();
  }, [user]);

  const fetchChats = async () => {
    const { data } = await supabase
      .from("chats")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setChats(data || []);
    if (data && data.length > 0) {
      setCurrentChatId(data[0].id);
    }
  };

  // Load messages
  useEffect(() => {
    if (currentChatId) fetchMessages(currentChatId);
  }, [currentChatId]);

  const fetchMessages = async (chatId: string) => {
    const { data } = await supabase
      .from("messages")
      .select("*")
      .eq("chat_id", chatId)
      .order("created_at");

    setMessages(data || []);
  };

  // Create chat
  const createNewChat = async () => {
    if (!user) return;

    const { data } = await supabase
      .from("chats")
      .insert([{ title: "New Chat", user_id: user.id }])
      .select()
      .single();

    setChats((prev) => [data, ...prev]);
    setCurrentChatId(data.id);
    setMessages([]);
  };

  // Send message
  const sendMessage = async () => {
    if (!input.trim() || !currentChatId || loading || !user) return;

    setLoading(true);
    const userMessage = input.trim();
    setInput("");

    const { data: userMsg } = await supabase
      .from("messages")
      .insert([
        {
          chat_id: currentChatId,
          user_id: user.id,
          role: "user",
          content: userMessage,
        },
      ])
      .select()
      .single();

    if (userMsg) setMessages((prev) => [...prev, userMsg]);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ message: userMessage }),
        }
      );

      const result = await response.json();
      const aiText = result.response || "No response";

      const { data: aiMsg } = await supabase
        .from("messages")
        .insert([
          {
            chat_id: currentChatId,
            user_id: user.id,
            role: "assistant",
            content: aiText,
          },
        ])
        .select()
        .single();

      if (aiMsg) setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      
      {/* Sidebar */}
      <div className="w-64 bg-white border-r p-4 flex flex-col">
        <button
          onClick={createNewChat}
          className="bg-blue-600 text-white py-2 rounded-lg mb-4 hover:bg-blue-700"
        >
          + New Chat
        </button>

        <div className="flex-1 overflow-y-auto space-y-2">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setCurrentChatId(chat.id)}
              className={`p-2 rounded cursor-pointer ${
                currentChatId === chat.id
                  ? "bg-blue-100 text-blue-600"
                  : "hover:bg-gray-100"
              }`}
            >
              {chat.title}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <p className="text-gray-400 text-center mt-20">
              Start a conversation 👋
            </p>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-md ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white border"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <p className="text-gray-400">AI is typing...</p>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t bg-white flex">
          <input
            className="flex-1 border rounded-lg px-4 py-2 outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a legal question..."
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />
          <button
            onClick={sendMessage}
            className="ml-2 bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}