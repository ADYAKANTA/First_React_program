import { useState } from "react";

function Usestate() {
    const [count,setCount]=useState(0);
    return(
        <>
        <p>Count:{count}</p>
        <button onClick={()=> setCount(count+5)}>Increment</button>
        </>
    )
}

export default Usestate