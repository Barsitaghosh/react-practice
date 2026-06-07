import { useState } from "react";

function Component(){
    const[name,setname]=useState("")
    const[password,setpassword]=useState("")
    const[email,setemail]=useState("")

    return(
        <div>
            <h1>controlled component</h1>
            <form action="" method="get">
                <input type='text'value={name}placeholder="name" onChange={(event)=>setname(event.target.value)}></input>
                <input type='password'value={password}placeholder="password" onChange={(event)=>setpassword(event.target.value)}></input>
                <input type='email'value={email}placeholder="email" onChange={(event)=>setemail(event.target.value)}></input>
                <button>submit</button>
                <button onClick={()=>{setname("");setemail("");setpassword("")}}>clear</button>
                <h1>{name}</h1>
                <h1>{password}</h1>
                <h1>{email}</h1>

            </form>
        </div>
    )
}
export default Component;