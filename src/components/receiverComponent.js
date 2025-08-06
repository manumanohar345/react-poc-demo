import React from "react";

function receiverComponent({ onReceive }) {
    const handleReceive = () => {
        onReceive('Hello from ReceiverComponent!');
    };

    return (
        <div>
            <h2>Receiver Component</h2>
            <button onClick={handleReceive}>Receive Message</button>
        </div>
    );
}
export default receiverComponent;