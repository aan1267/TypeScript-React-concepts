import type { ReactNode } from "react";

//ReactNode → Anything React can render
interface UserCardProps {
    id : string;
    name?: string;
    subtitle ?:  ReactNode
}


// cannot take** any** type in ts 
export function UserCart({ id , name, subtitle}:UserCardProps){
    const display = name ?? "Guest"

    return(
        <div>
            <h1>{display}</h1>
            <p>{id}</p>
            <p>{subtitle}</p>
        </div>
    )
}



