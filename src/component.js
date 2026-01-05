import { useState } from "react"

let Number=()=>{
    let [random,setrandom]=useState(0)
    function randomnumber(){
        setrandom((Math.floor(Math.random()*10)+1))
    }
return(
    <>
    <div>
        <h1>{random}</h1>
        <button onClick={randomnumber}>random number</button>
    </div>
    </>
)
}
export default Number