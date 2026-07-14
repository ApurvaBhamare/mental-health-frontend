export default function MessageBubble({ msg }) {
const isUser = msg.sender === "user";

return (
<div
style={{
display: "flex",
justifyContent: isUser
? "flex-end"
: "flex-start",
}}
>
<div
style={{
maxWidth: "70%",
padding: "12px 16px",
borderRadius: "16px",
marginBottom: "10px",
background: isUser
? "#3b82f6"
: "#e2e8f0",
color: isUser ? "white" : "black",
}}
>
{msg.text} </div> </div>
);
}
