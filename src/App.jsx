
import { useEffect, useRef, useState } from "react";
import { sendMessage } from "./api/chat";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Sidebar from "./components/Sidebar";
import MoodChart from "./components/MoodChart";
import { getMoodHistory } from "./api/mood";
import Dashboard from "./pages/Dashboard";



export default function App() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [chatTitles, setChatTitles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [moods,setMoods]=useState([]);



  const chatRef = useRef(null);

  const isLoggedIn = !!localStorage.getItem("token");
  const userName = localStorage.getItem("name") || "You";

//   
useEffect(() => {

  const savedChat = localStorage.getItem("chat");

  if (savedChat) {

    setMessages(JSON.parse(savedChat));

  } else {

    setMessages([
      {
        sender: "ai",
        text: "Hi 👋 I'm MindSathi. How are you feeling today?",
        time: new Date().toLocaleTimeString()
      }
    ]);

  }

}, []);


  useEffect(() => {

  loadMoods();

}, []);

  useEffect(() => {
    localStorage.setItem(
      "chat",
      JSON.stringify(messages)
    );
  }, [messages]);

  useEffect(() => {


    const titles = messages
      .filter(msg => msg.sender === "user")
      .map(msg => msg.text);

    setChatTitles(titles);


  }, [messages]);

  useEffect(() => {


    if (chatRef.current) {
      chatRef.current.scrollTop =
        chatRef.current.scrollHeight;
    }


  }, [messages, loading]);


const loadMoods = async () => {

  const data = await getMoodHistory();

  setMoods(data);

};  



 
const handleSend = async () => {

  if (!message.trim()) return;

  const currentMessage = message;

  const userMessage = {
    sender: "user",
    text: currentMessage,
    time: new Date().toLocaleTimeString()
  };

  // Show user message immediately
  setMessages(prev => [
    ...prev,
    userMessage
  ]);

  setMessage("");

  try {

    setLoading(true);

    const data = await sendMessage(currentMessage);

    setMessages(prev => [
      ...prev,
      {
        sender: "ai",
        text: data.reply,
        time: new Date().toLocaleTimeString()
      }
    ]);

    await loadMoods();

  } catch (err) {

    console.log(err);

    setMessages(prev => [
      ...prev,
      {
        sender: "ai",
        text: "⚠️ Something went wrong.",
        time: new Date().toLocaleTimeString()
      }
    ]);

  } finally {

    setLoading(false);

  }

};


  if (!isLoggedIn) {


    return showRegister ? (

      <Register
        goToLogin={() =>
          setShowRegister(false)
        }
      />

    ) : (

      <Login
        goToRegister={() =>
          setShowRegister(true)
        }
      />

    );


  }

  return (

    <div
      style={{
        ...styles.page,
        background: darkMode
          ? "#0f172a"
          : "linear-gradient(135deg,#667eea,#764ba2,#89f7fe)"
      }}
    >

      <div style={styles.container}>

        <Sidebar
          chatTitles={chatTitles}
          userName={userName}
        />

        <div style={styles.card}>

          <div style={styles.header}>

            <div >
              🌿 MindSathi

              <div
                style={{
                  fontSize: "12px"
                }}
              >
                Hi {userName} 👋
              </div>

            </div>

            <button
              style={styles.darkBtn}
              onClick={() =>
                setDarkMode(!darkMode)
              }
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

          </div>

          <div
            ref={chatRef}
            style={styles.chatBox}
          >

            {messages.map((msg, i) => (

              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.sender === "user"
                      ? "flex-end"
                      : "flex-start"
                }}
              >

                <div
  style={{
    ...styles.bubble,
    background:
      msg.sender === "user"
        ? "#4facfe"
        : "#ffffff",
    color:
      msg.sender === "user"
        ? "#ffffff"
        : "#000000"
  }}
>

  <div>
    {msg.text}
  </div>

  <div
    style={{
      fontSize: "10px",
      marginTop: "6px",
      opacity: 0.7,
      textAlign: "right"
    }}
  >
    {msg.time}
  </div>

</div>

              </div>

            ))}

            {loading && (
              <div>
                🤖 AI is typing...
              </div>
            )}

          </div>

          <div style={styles.inputBox}>

            <input
  value={message}
  onChange={(e) =>
    setMessage(e.target.value)
  }

  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  }}

  placeholder="Type message 😊"
  style={styles.input}
/>

            <button
              onClick={handleSend}
              style={styles.button}
            >
              Send 🚀
            </button>

          </div>

        </div>

      </div>

    </div>


  );
}

const styles = {

  page: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },

  container: {
    width: "95%",
    maxWidth: "1400px",
    height: "90vh",
    display: "flex",
    gap: "20px"
  },

  card: {
    flex: 1,
    height: "100%",
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(20px)",
    borderRadius: "28px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)"
  },

  header: {
    height: "80px",
    padding: "0 22px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background:
      "linear-gradient(135deg,#7F00FF,#E100FF)",
    color: "#fff",
    fontWeight: "bold"
  },

  darkBtn: {
    border: "none",
    background: "transparent",
    color: "#fff",
    cursor: "pointer",
    fontSize: "22px"
  },

  chatBox: {
    flex: 1,
    padding: "20px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  bubble: {
    padding: "14px 18px",
    borderRadius: "20px",
    maxWidth: "75%",
    boxShadow:
      "0 5px 15px rgba(0,0,0,0.15)"
  },

  inputBox: {
    display: "flex",
    padding: "18px",
    gap: "12px"
  },

  input: {
    flex: 1,
    height: "52px",
    border: "none",
    outline: "none",
    borderRadius: "16px",
    padding: "0 18px"
  },

  button: {
    width: "100px",
    border: "none",
    borderRadius: "16px",
    background:
      "linear-gradient(135deg,#36d1dc,#5b86e5)",
    color: "#fff",
    cursor: "pointer"
  }

};


  




