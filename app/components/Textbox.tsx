"use client";
import React from "react";
import { useState } from "react";
import Message from "./Message";
import { callGemini } from "../services/GoogleGemini";

export interface message {
    text: string,
    sender: Sender,
    timestamp: Date
}

export enum Sender {
    user = "User",
    bot = "Bot"
}
export default function TextBox() {
    const [messages, setMessages] = useState<message[]>(() => {
        return [
            {
                text: "Test",
                sender: Sender.user,
                timestamp: new Date()
            }];

    });

    const [text, setText] = useState<string>("");

    function addUserMessage() {
        setMessages((prevMessages) => [
            ...prevMessages,
            {
                text: "user message",
                sender: Sender.user,
                timestamp: new Date()
            }
        ]);
    }

    function addBotMessage() {
        setMessages((prevMessages) => [
            ...prevMessages,
            {
                text: "bot message",
                sender: Sender.bot,
                timestamp: new Date()
            }
        ]);
    }

    function sendMessage() {
        setMessages((prevMessages) => [
            ...prevMessages,
            {
                text: text,
                sender: Sender.user,
                timestamp: new Date()
            }
        ]);
        callGemini(text);

        setText((prevText) => (""));

        
    }

    function setInputText(e: React.ChangeEvent<HTMLInputElement>) {
        setText((prevText) => (e.target.value));
    }

    function callGoogleGemini() {
        callGemini("");
    }


    return (
        <>
            <div>
                <div style={{ width: '500px', height: '500px', border: '5px', borderRadius: '5px', color: 'black', borderStyle: 'solid' }}>
                    {
                        messages.map((text, index) => (
                            <Message
                                key={index}
                                text={text.text}
                                sender={text.sender}
                                timestamp={text.timestamp}
                            />
                        ))
                    }

                </div>
                <div style={{width: '500px'}}>
                    <input type="text" placeholder="Type a message..." onChange={setInputText}/>
                    <button onClick={sendMessage}>Send</button>
                </div>
                
            </div>
            <div>
                <button onClick={callGoogleGemini}>Gemini</button>
            </div>
        </>
    );
}