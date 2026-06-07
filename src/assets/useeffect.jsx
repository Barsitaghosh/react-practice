import { useState } from "react";
import { useEffect } from "react";

const Useeffect=({count,data1})=>{
    const[counter,setcounter]=useState(0)
    const[data,setdata]=useState(0)
    const[display,setdisplay]=useState(true)
   
    
    useEffect(()=>{
    console.log("mounting phase1")
    },[])
 useEffect(()=>
{
    console.log("updated phase")
},[counter])
 useEffect(()=>{
    return()=>{
        console.log("unmounting phase")
    }

 },[])   

    return(
        <div>
            {
           display? <h1>counter={counter},Data={data}</h1>:null
            }
            <button onClick={()=>setcounter(counter+1)}>counter{counter}</button>
            <button onClick={()=>setdata(data+1)}>data{data}</button>
            <button onClick={()=>setdisplay(!display)}>toggle</button>
            

       

        </div>
    )

}
export default Useeffect;