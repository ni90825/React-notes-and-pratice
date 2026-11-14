import React from 'react';
import {useState} from "react"

const Counter = () => {
    const [counter,setCounter]=useState(0);
    const [text,setText]=useState("");

    const handler_function=(functionexec)=>{
        const value=functionexec(counter);
        
        setCounter((prev)=>{
            prev > value ? setText("Decrement") : setText("Increment");
            return value;

            // main mistake is that state updater function should be pure , so we should check (prev > value ? setText("Decrement") : setText("Increment");) outside of state updater function.

            // whatever state request came till rerendering teh component , all state request get batch , its new value get calculate and render in one cycle only . means only one rendering happens
        })
    }

    
  return (
    <div>
      <p>{counter}</p>

      <p>{text}</p>

      <button onClick={()=>{handler_function((prev)=>prev+1)}}>Increment</button>
        <br/>
      <button onClick={()=>{handler_function((prev)=>prev-1)}}>Decrement</button>
        <br/>
      <button onClick={()=>{handler_function((prev)=>0)}}>Reset</button>
    </div>
  )
}

export default Counter
