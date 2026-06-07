import { useState } from "react";

function Radio(){
    const[gender,setgender]=useState("female");
    return(
        <div>
            <h1>radio</h1>
            <h4>select your gender</h4>
            < input type="radio" onChange={(event)=>setgender(event.target.value)}name="gender" value="female"id="female"checked={gender=="female"}/>
            <label htmlFor="female" >female</label>
            <input type="radio"onChange={(event)=>setgender(event.target.value)} name="gender" value="male" id="male"/>
            <label htmlFor="male" checked={gender=="male"}>male</label>
            <h1>select gender:{gender}</h1>
            <br></br>
            <h1>select city</h1>
            <select defaultValue={"kolkata"}>
                <option value="kolkata">kolkata</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
            </select>
        </div>
    )

}
export default Radio;