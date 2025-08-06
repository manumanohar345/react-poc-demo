import React, {useRef} from "react";

function UseRefExample() {
    const inputRef = useRef(null);

    const focusInput = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <div>
            <input ref={inputRef} type="text" placeholder="Focus me with button" />
            <button onClick={focusInput}>Focus Input</button>
        </div>
    );
}

export default UseRefExample;