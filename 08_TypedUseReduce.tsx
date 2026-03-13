import { useReducer, type Dispatch } from "react";

   type CounterState ={
     count : number;
     step : number;
   }

   type Action = | {type :"INCREAMENT"} | {type : "DECREAMENT"} |{type:"RESET",to?:number}

   function init(initialCount : number):CounterState {
         return {count :initialCount ,step: 1} 
    }

    function counterReducer(state:CounterState,action:Action):CounterState{
      switch (action.type) {
        case "INCREAMENT":
          return {...state,count:state.count + state.step}
          
       case "DECREAMENT":
          return {...state,count:state.count - state.step}
      case "RESET":
         return {...state,count:action.to??0}
        default: 
          return state;
      }
    }

export function TypedReducer({initial=0}:{initial?:number}){
 
    const [state,dispatch] = useReducer(counterReducer,initial,init);
   return(
    <div>
         {state.count}
         <button onClick={()=>dispatch({type:"INCREAMENT"})}>increament</button>
         <button onClick={()=>dispatch({type:"RESET",to:4})}>reset</button>
    </div>
   )
}

type counterDispatch = Dispatch<Action>

function SmallChild({dispatch}:{dispatch:counterDispatch}){
 return(
   <div>
      <button onClick={()=>dispatch({type:"INCREAMENT"})}>Click from child component</button>
   </div>
 )
}