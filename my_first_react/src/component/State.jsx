import {useState} from 'react';
function State() {
    const [count, setCount] = useState(0);
    return (
        <>
        Count: {count}
        <br />
        <button onClick={()=> setCount(count + 1)}>Increase</button>
        </>
    );
}
export default State;