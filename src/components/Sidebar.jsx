
import { useNavigate } from "react-router-dom";

export default function Sidebar({
  chatTitles,
  userName,
  setPage
}) {
  return (

    <div style={styles.sidebar}>

      <div>

        {/* Profile Section */}

        <div style={styles.profile}>

          <div style={styles.avatar}>
            🤗
          </div>

          <h2 style={styles.logo}>
            🌿 MindSathi
          </h2>

          <p style={styles.username}>
            👋 {userName}
          </p>

        </div>

        {/* Chat List */}

        {chatTitles.length === 0 ? (

          <div style={styles.empty}>
            No chats yet 😊
          </div>

        ) : (

          chatTitles.map((chat, index) => (

            <div
              key={index}
              style={styles.item}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#475569";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#334155";
              }}
            >
              😊 {
                chat.length > 25
                  ? chat.substring(0, 25) + "..."
                  : chat
              }
            </div>

          ))

        )}

      </div>

      {/* Buttons Bottom */}

      <div>

        <button
  style={styles.moodBtn}
  onClick={() => navigate("/dashboard")}
>
  📊 Dashboard
</button>


<button
  style={styles.moodBtn}
  onClick={() => setPage("mood")}
>
  📈 Mood History
</button>

        <button
          style={styles.newChatBtn}
          onClick={() => {

            localStorage.removeItem("chat");

            window.location.reload();

          }}
        >
          ➕ New Chat
        </button>

        <button
          style={styles.logoutBtn}
          onClick={() => {

            localStorage.clear();

            window.location.reload();

          }}
        >
          🚪 Logout
        </button>

      </div>

    </div>

  );

}

const styles = {

  sidebar: {
    width: "280px",
    height: "95%",
    background: "#1e293b",
    color: "white",
    borderRadius: "24px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
  },

  profile: {
    textAlign: "center",
    marginBottom: "25px"
  },

  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "linear-gradient(135deg,#ec4899,#8b5cf6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "30px",
    margin: "0 auto 15px"
  },

  logo: {
    marginBottom: "8px",
    color: "#f472b6"
  },

  username: {
    opacity: "0.8",
    fontSize: "14px"
  },

  item: {
    background: "#334155",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "10px",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },

  empty: {
    textAlign: "center",
    opacity: "0.7"
  },

  newChatBtn: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "12px",
    background: "#3b82f6",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    marginBottom: "10px"
  },

  logoutBtn: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "12px",
    background: "#ef4444",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },
  moodBtn: {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "12px",
  background: "#8b5cf6",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  marginBottom: "10px"
},

};