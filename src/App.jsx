import Component from "./controlledcomponent"
import Checkbox from "./assets/checkbox"
import Radio from "./radiobutton"
import Array from "./assets/array"
import Nestedarray from "./nestedarray"
import Useeffect from "./assets/useeffect"
import { useState } from "react"
import Stylecard from "./assets/Stylecard"
function App(){
  const count = 10;
  const data1 = 20;
  const [show, setShow] = useState(true);
 
  return(
    <div>
      <Stylecard/>
      <Component/>  
      <Checkbox/>
      <Radio/>
       <button onClick={() => setShow(!show)}>
        Toggle Component
      </button>
      {show && <Useeffect count={count} data1={data1} />}
     


    </div>
    
  )
}
export default App