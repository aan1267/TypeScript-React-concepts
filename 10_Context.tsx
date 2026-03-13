

// context and useContext 

import { createContext, useContext, useState, type ReactNode } from "react";

export type GlobalState ={
 flag: string;
 setFlag : (c:string) => void; 
}

export const MyGlobalContext = createContext<GlobalState>({
    flag : "hello",
    setFlag :()=>{}
});

// use in multiple places 
export const useGloblContext = () => useContext(MyGlobalContext);

// 2nd way of doing 
export function GlobalState({children}:{children :ReactNode}){
    const [flag,setFlag] = useState("");
    <MyGlobalContext.Provider value={{flag,setFlag}}>children</MyGlobalContext.Provider>
}
