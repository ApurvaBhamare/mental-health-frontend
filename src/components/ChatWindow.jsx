import MessageBubble from "./MessageBubble";

export default function ChatWindow({
messages,
loading,
chatRef,
}) {
return ( <div ref={chatRef} style={styles.chatBox}>
{messages.map((msg, i) => ( <MessageBubble
       key={i}
       msg={msg}
     />
))}

```
  {loading && (
    <p>🤖 AI is typing...</p>
  )}
</div>


);
}

const styles = {
chatBox: {
flex: 1,
padding: "20px",
overflowY: "auto",
},
};
