import { useState } from "react"

export default function Batsman(){

    const [runs,setRuns] = useState(0);

    const handleSing =()=>{

        const newSing = runs+1;
        setRuns(newSing)
    }

    const handleSix=()=>{
        const updateRuns = runs+6;
        setRuns(updateRuns)
    }

    return(

        <div>
            <h2>Player: Bangla Batsman</h2>

            {
                runs>=50 && <p>you hit the fifty</p>
            }
            <h3>Score :{runs} </h3>

            <button onClick={handleSing}> Single Runs</button>
            <button onClick={handleSix}> Six Runs</button>
        </div>
    )
}