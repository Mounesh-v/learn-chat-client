import React, { useState, useEffect, useRef } from "react";
import msg_notification from "../../src/notification.mp3";

const Chat = ({ socket, userName, room }) => {
  const [currentMessage, setCurrentMessage] = useState("");
  const [msgList, setMsgList] = useState([]);
  let hour = new Date(Date.now()).getHours();

  const sendMsg = async () => {
    if (currentMessage != "") {
      const notification = new Audio(msg_notification);
      const msgData = {
        id: Math.random(),
        room: room,
        author: userName,
        msg: currentMessage,
        time:
          hour >= 12
            ? hour + ":" + new Date(Date.now()).getMinutes() + " PM"
            : hour + ":" + new Date(Date.now()).getMinutes() + " AM",
      };

      await socket.emit("send_msg", msgData);
      setMsgList((list) => [...list, msgData]);
      setCurrentMessage("");
      notification.play();
    }
  };

  useEffect(() => {
    const handleRecieveMsg = (data) => {
      setMsgList((list) => [...list, data]);
    };
    socket.on("recieve_msg", handleRecieveMsg);
    return () => {
      socket.off("recieve_msg", handleRecieveMsg);
    };
  }, [socket]);

  const containRef = useRef(null);

  useEffect(() => {
    containRef.current.scrollTop = containRef.current.scrollHeight;
  }, [msgList]);

  return (
    <>
      <div className="chat_container">
        <h1>Welcome {userName}</h1>
        <div className="chat_box">
          <div ref={containRef} className="auto-scrolling-div">
            {msgList.map((data) => (
              <div
                key={data.id}
                className="msgContent"
                id={userName == data.author ? "you" : "other"}
              >
                <div>
                  <div className="msg" id={userName == data.author ? "y" : "b"}>
                    <p>{data.msg}</p>
                  </div>
                  <div className="msg_detail">
                    <p>{data.author}</p>
                    <p>{data.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="chat_body">
            <input
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              type="text"
              placeholder="Type Your message"
              onKeyPress={(e) => {
                e.key === "Enter" && sendMsg();
              }}
            />
            <button onClick={sendMsg}>&#9658;</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chat;
