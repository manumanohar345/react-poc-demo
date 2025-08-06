import React from "react";

function ChildComponent({ message, onNotify }) {
    return (
        <div>
            <h2>Child Component</h2>
            <p>{message}</p>
            <button onClick={() => onNotify('Hello from child!')}>Notify Parent</button>;
        </div>
    );
}
export default ChildComponent;