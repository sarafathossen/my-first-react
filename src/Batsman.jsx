import { useState } from "react"

export default function Batsman(){
    const[runs, setRuns] = useState(0)
    const [sixes, setSixes]=useState(0)
    const handelSingel=()=>{

        const updateRuns=runs + 1;
        setRuns(updateRuns)
    }
    const handelFour=()=>{
        const updateRuns= runs +4;
        setRuns(updateRuns)
    }
    const handelSix=()=>{
        const updateRuns =runs +6;
        const updatedSixes = sixes +1;
        setSixes(updatedSixes)
        setRuns(updateRuns)
    }
    return(
        <div>
            <h3>Players : Bangla Batsman</h3>
            <p><small>Six Count: {sixes} </small></p>
            {
                runs>50 && <h1>Got Haf Senture</h1>
            }
            <h1>Score : {runs} </h1>
            <button onClick={handelSingel} >Singel</button>
            <button onClick={handelFour} >Four</button>
            <button onClick={handelSix} >Six</button>
        </div>
    )
}