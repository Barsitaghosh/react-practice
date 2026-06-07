import { useState } from "react";

function Checkbox(){
    const[skills,setskills]=useState([])
    const handle=(event)=>{
        console.log(event.target.value,event.target.checked);
        if(event.target.checked){
            setskills([...skills,event.target.value])
        }
        else{
            setskills([skills.filter((item)=>item!=event.target.value)])
        }
    }
    return(
        <div>
            <h1>checkbox</h1>
            <input type="checkbox"onChange={handle}id="php"value="php"/>
            <label htmlFor="php">PHP</label>
            <input type="checkbox"onChange={handle}id="java"value="java"/>
            <label htmlFor="java">JAVA</label>
            <input type="checkbox"onChange={handle}id="js"value="js"/>
            <label htmlFor="js">JS</label>
            <h1>{skills.toString()}</h1>
        </div>

    )
}
export default Checkbox;