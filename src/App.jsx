import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import io from "socket.io-client"; //1. import io
import Chat from "./Components/Chat";
import entry from "../src/entry.wav"
const socket = io.connect("http://localhost:3000");

function App() {
  const [userName, setUserName] = useState("");
  const [room, setRoom] = useState("");
  const [showChat, setShowChat] = useState(false);

  const notification = new Audio(entry)

  const join_chat = () => {
    if (userName !== "" || room !== "") {
      socket.emit("join_room", room);
      setShowChat(true);
      notification.play();
    }
  };

  return (
    <>
      {!showChat && (
        <div className="join_room">
          <h1>Join The Room</h1>
          <input
            onChange={(e) => setUserName(e.target.value)}
            type="text"
            placeholder="Enter your name..."
          />
          <input
            onChange={(e) => setRoom(e.target.value)}
            type="text"
            placeholder="Enter chat room ..."
          />
          <button onClick={join_chat}>Join Room</button>
        </div>
      )}

      {showChat && <Chat socket={socket} userName={userName} room={room} />}
    </>
  );
}

export default App;
