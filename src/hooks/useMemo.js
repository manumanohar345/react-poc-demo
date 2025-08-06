import React, { useState, useMemo } from "react";
function UseMemoExample() {
    const [count, setCount] = useState(0);
    const [show, setShow] = useState(true);

    const expensiveCalculation = (num) => {
        console.log("Calculating...");
        return num * 2;
    };

    const memoizedValue = useMemo(() => expensiveCalculation(count), [count]);

    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setShow(!show)}>Toggle Show</button>
            {show && <p>Memoized Value: {memoizedValue}</p>}
        </div>
    );
}
export default UseMemoExample;
