// in react we directly destructure it  
// When a parent component receives children,
// we must define its type in TypeScript.
// Two ways:
// Add children?: ReactNode
// Use PropsWithChildren

import type { PropsWithChildren, ReactNode } from "react";

//1 way 
type PanelProps = {
     title : string;
     children ?: ReactNode
}


export function Panel({title , children}:PanelProps){
    return(
      <section>
         <h1>Panel</h1>
         <div>{children ?? <em>no children present</em>}</div>
      </section>
    )
}


// PropsWithChildren automatically adds:
// children?: ReactNode  So:
// children is added automatically
// It is optional by default

interface RequiredChildrenProps extends PropsWithChildren{
  title : string,
  children : ReactNode // mandatory he

}


export function RequiredChildrenPanel({title , children}:RequiredChildrenProps){
    return(
      <section>
         <h1>Panel</h1>
         <div>{children}</div>
      </section>
    )
}
