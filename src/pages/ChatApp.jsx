
// import { useEffect, useRef, useState } from "react";
// import { sendMessage } from "./api/chat";
// import Sidebar from "./components/Sidebar";
// import { getMoodHistory } from "./api/mood";

// export default function ChatApp() {

//   const [message, setMessage] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [chatTitles, setChatTitles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [moods, setMoods] = useState([]);

//   const chatRef = useRef(null);

//   const userName = localStorage.getItem("name") || "You";

//   useEffect(() => {
//     setMessages([
//       {
//         sender: "ai",
//         text: "Hi 👋 I'm MindSathi. How are you feeling today?",
//         time: new Date().toLocaleTimeString()
//       }
//     ]);
//   }, []);

//   useEffect(() => {
//     loadMoods();
//   }, []);

//   const loadMoods = async () => {
//     const data = await getMoodHistory();
//     setMoods(data);
//   };

//   useEffect(() => {
//     const titles = messages
//       .filter(msg => msg.sender === "user")
//       .map(msg => msg.text);

//     setChatTitles(titles);
//   }, [messages]);

//   useEffect(() => {
//     if (chatRef.current) {
//       chatRef.current.scrollTop = chatRef.current.scrollHeight;
//     }
//   }, [messages, loading]);

//   const handleSend = async () => {

//     if (!message.trim()) return;

//     const userMsg = {
//       sender: "user",
//       text: message,
//       time: new Date().toLocaleTimeString()
//     };

//     setMessages(prev => [...prev, userMsg]);
//     setMessage("");

//     try {
//       setLoading(true);

//       const data = await sendMessage(message);

//       setMessages(prev => [
//         ...prev,
//         {
//           sender: "ai",
//           text: data.reply,
//           time: new Date().toLocaleTimeString()
//         }
//       ]);

//       await loadMoods();

//     } catch (err) {
//       console.log(err);
//     }

//     setLoading(false);
//   };

//   return (
//     <div style={{ display: "flex", height: "100vh" }}>

//       <Sidebar
//         chatTitles={chatTitles}
//         userName={userName}
//       />

//       <div style={{ flex: 1, padding: "20px" }}>

//         <div ref={chatRef} style={{ height: "80vh", overflowY: "auto" }}>

//           {messages.map((msg, i) => (
//             <div key={i} style={{ textAlign: msg.sender === "user" ? "right" : "left" }}>
//               <div style={{
//                 display: "inline-block",
//                 padding: "10px",
//                 margin: "5px",
//                 borderRadius: "10px",
//                 background: msg.sender === "user" ? "#4facfe" : "#eee"
//               }}>
//                 {msg.text}
//               </div>
//             </div>
//           ))}

//         </div>

//         <input
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSend()}
//           placeholder="Type message..."
//         />

//         <button onClick={handleSend}>Send</button>

//       </div>

//     </div>
//   );
// }
