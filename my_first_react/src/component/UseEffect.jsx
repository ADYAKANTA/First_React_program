import {useEffect,useState}from "react"

function UseEffect() {
    const [click, setClick]=useState(0);
    useEffect (()=>{
        document.title=`You clicked for ${click} times`;
    } , [click]);
    return (
   <>
   <h1>You clicked for:{click} times</h1>
    <button onClick={()=>setClick(click+1)}>Click me</button>
   </>
  )
}

export default UseEffect