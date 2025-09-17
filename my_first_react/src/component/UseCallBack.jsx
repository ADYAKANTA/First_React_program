import { useCallback, useState } from "react";
import Button from "./Button";

function UseCallBack() {
    const [count, setCount] = useState(0);
    const [click, setClick] = useState(0);
    const increment = useCallback(() => {
        setCount(count + 5);
    }, [count])
    console.log('useCallback called');

    return (
        <>
            <h2>You Clicked for: {click}</h2>
            <button onClick={() => setClick(click + 1)}>CliCK Here</button>
            <br />
            <h2>You Clicked For {count} times.</h2>
            <Button handelClick={increment} text={"increment"} />
        </>
    )
}
export default UseCallBack