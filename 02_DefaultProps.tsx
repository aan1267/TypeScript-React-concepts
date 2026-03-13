
type GreetProps = {
    name? :string,
    shout?: boolean
}

export function GreetA({name = "Guest",shout = false} : GreetProps){
   const text = shout ? name.toUpperCase() : name
    return  <p>"hi" {text}</p>

}

export function GreetB(props : GreetProps){
   const n  = props.name ?? 'Guest'
   const shout = props.shout ?? "shout"
}