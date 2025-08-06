// Used to add state to functional components.

import React, { useState } from 'react';
function CounterState() {
    const [count, setCount] = useState(0); // initial state is 0

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}

export default CounterState;