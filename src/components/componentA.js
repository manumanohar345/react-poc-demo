import React, { useContext } from "react";
import MyContext from "../hooks/MyContext";

function ComponentA() {
    const SharedData = useContext(MyContext);
    return (
        <div>{SharedData.message}</div>

    );
}
export default ComponentA;