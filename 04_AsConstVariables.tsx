//as const 

const variants = ["primary","secondary"] as const;

type Variant = (typeof variants) [number]

type BadgeProps = {
    label : string;
    variant?: Variant

}

export function Badge({label , variant = "primary"}: BadgeProps){
    const styles : Record<Variant,React.CSSProperties> = {
       primary : {
         color : "red",
       },
       secondary : {
        color : "blue"
       }
    }
   return <span style ={styles[variant]}>{label}</span>
}