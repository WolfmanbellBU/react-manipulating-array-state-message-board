import { useState } from "react";

function MessageBoard() {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");

  const handleMessageTextChange = (event) => {
    setMessageText(event.target.value);
  };

  const handleSubmitMessage = (event) => {
    event.preventDefault();
    const newMessage = [...messages, messageText];
    setMessages(newMessage);
    setMessageText("");
  };

  const deleteMessage = (messageIndex) => {
    const newMessage = [...messages];
    newMessage.splice(messageIndex, 1);
    setMessages(newMessage);
  };

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            onChange={handleMessageTextChange}
            value={messageText}
          />
        </label>
        <button
          className="submit-message-button"
          onClick={handleSubmitMessage}
        >
          Submit
        </button>
      </div>
      <div class="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button
              className="delete-button"
              onClick={() => deleteMessage(index)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
