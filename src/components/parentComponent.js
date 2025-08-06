import React, { useState } from 'react';
import ChildComponent from "./childComponent";
import ReceiverComponent from "./receiverComponent";
import SenderComponent from "./senderComponent";

function ParentComponent() {
    const [message, setMessage] = useState('');
    const handleNotify = (msg) => {
        setMessage(msg);
    };
    return (
        <div>
            <h1>Parent Component</h1>
            <p>This is the parent component.</p>
            <ChildComponent message="Hello from parent!" onNotify={handleNotify} />
            <p>{message}</p>
            <SenderComponent onSend={handleNotify} />
            <ReceiverComponent onReceive={handleNotify} />
        </div>
    );
}
export default ParentComponent;