import { useState } from "react"

export default function Counter(){

    const handler =()=>{

     
        
        const newCount = count+1
        setCount(newCount)
        
    }
    const [count,setCount]= useState(0);
    const counterStyle = {
        border: '2px solid yellow'

    }
    return(
        <div style={counterStyle}>
            <h2>Count :{count} </h2>
            <button onClick={handler}>Add </button>
        </div>
    )
}