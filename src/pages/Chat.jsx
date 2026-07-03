import { useState } from "react";
import API from "../services/api";

function Chat() {

    const [message, setMessage] = useState("");
    const [reply, setReply] = useState("");

    const sendMessage = async () => {

        if (message === "") {

            alert("Please type a question.");

            return;

        }

        try {

            const response = await API.post("/chat", {

                message: message

            });

            setReply(response.data.reply);

        } catch (error) {

            console.log(error);

            alert("Unable to connect.");

        }

    };

    return (

        <div>

            <h1>AI Health Chat</h1>

            <input

                type="text"

                placeholder="Ask your health question..."

                value={message}

                onChange={(e)=>setMessage(e.target.value)}

            />

            <br /><br />

            <button onClick={sendMessage}>

                Ask AI

            </button>

            <br /><br />

            <h3>{reply}</h3>

        </div>

    );

}

export default Chat;