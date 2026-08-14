import { message, Sender } from "./Textbox";
export default function Message({text, sender, timestamp} : message) {
    return (
        <div style={{justifyItems: sender === Sender.user ? "right" : "left"}}>
            <p style={{backgroundColor: sender === Sender.user ? "pink" : "gray", textAlign: sender === Sender.user ? "right" : "left"}}>{text} {sender} {timestamp.toDateString()}</p>
        </div>
    );
}