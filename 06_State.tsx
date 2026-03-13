import { useState } from "react";


export function Counter(){
    const [count,setCount] = useState(0) // inferred as a number in case of number string boolean

    return (
        <>
          <button onClick={()=>setCount(count+1)}></button>
          <h1>Result is,{count}</h1>
        </>
    )
}

type User ={
  name : string
}
// how union work with useState

export function LoaderDemo(){
        
    const [load,setLoad] = useState<LoadState>({status:"idle"});
    const [n,setN] = useState<number>(()=> heavyDefault())
    const [user,setUser] = useState<User | null>(null)
    type LoadState = 
        {status: "idle"} 
        | {status:"loading"} 
        | {status:"success";data:string} 
        | {status:"error";msg:string}


    async function fetchData(){
       setLoad({status:"loading"})

       // fetch 
       setLoad({status:"success",data:"fetched"})
       //catch
       setLoad({status:"error",msg:"error occureed "})
       
    }
       

    return (
        <>
         <h1>load</h1>
        </>
    )
}

// try to use function declarative every place 

function heavyDefault():number{
    return 100;
}


