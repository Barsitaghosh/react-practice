import Ulo from "../user1";
function Array(){
    const userdata=[{
        id:1,
        name:"A"
    },
    {
        id:2,
        name:"B"
    },
    {
        id:3,
        name:"B"
    }]
    return(
        <div> 
            <h1> reuse component</h1>{
            userdata.map((item)=> (
                <Ulo  key={item.id} user={item}/>
            )
                        
                        
            )
        }
        </div>

    )
}
export default Array;
