import React, { useCallback } from "react";

function UseCallBackExample({ onIncrement }) {
    // Wrapping the callback with useCallback
    const handleIncrement = useCallback(() => {
        onIncrement();
    }, [onIncrement]);
    return <button onClick={handleIncrement}>Increment</button>;
}
export default UseCallBackExample;