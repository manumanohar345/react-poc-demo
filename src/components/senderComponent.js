import React from "react";

function SenderComponent({ onSend }) {
    const handleSend = () => {
        onSend('Hello from SenderComponent!');
    };

    return (
        <div>
            <h2>Sender Component</h2>
            <button onClick={handleSend}>Send Message</button>
        </div>
    );
}
export default SenderComponent;