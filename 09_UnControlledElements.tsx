// useRef use - for unControlled form 
// when use controlled form use 
// when uncontrolled form when  you do not care about unrende ror render 

import { useRef } from "react"

function getString(fd:FormData,key:string):string | null{
    const result = fd.get(key)

    return typeof result === "string" ? result : null
}

function getNumberValue(fd:FormData,key:string):number | null{
    const extractStringValueFirst = getString(fd,key)

    if(extractStringValueFirst === null) return null;

    const convertToNumber =  Number(extractStringValueFirst)
    return Number.isFinite(convertToNumber) ? convertToNumber : null

    // return typeof result === "string" ? result : null
}

export function UnControlledForm(){

    const formRef = useRef<HTMLFormElement | null>(null)

    function handleSubmit(e:React.SubmitEvent<HTMLFormElement>){
      e.preventDefault()
      const fd = new FormData(e.currentTarget)
      const extractName = getString(fd,"name") ?? "no name"
      const extractNumber = getNumberValue(fd,"age")
    }
    return(
    <>
     <form onSubmit={handleSubmit} ref={formRef}>
        <input defaultValue="Guest"/>
        <input type="number" name="age" defaultValue="18" min={0}/>
        <button type="submit">Submit</button>
     </form>
    </>

    )
}

// why we get error  you make uncontrolled to controlled one element 
// const [val,setVal] = useState<string | undefined>(undefined)