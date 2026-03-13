// synthetic events - onClick, onChange,onSubmit,onKeyDown ,onKeyUp

// changeEvent concept
import { useState, type ChangeEvent } from "react";

function FormExample() {
  const [name, setName] = useState("");
  const [fruit,setFruit] = useState("apple");

  function handleButtonClick(e:React.MouseEvent<HTMLButtonElement>){
    e.preventDefault()
  }

  function handleSetName(e:ChangeEvent<HTMLInputElement>){
     setName(e.target.value)
  }

  function handleKeybordEvent(e:React.KeyboardEvent<HTMLInputElement>){
    if(e.key == "enter"){
        console.log("press enter");
    }
  }

  function handleFormSubmit(e:React.SubmitEvent<HTMLFormElement>){
    e.preventDefault();
  }

  function handleFruitChange(e:ChangeEvent<HTMLSelectElement>){

  }
  return (
    <form onSubmit={handleFormSubmit}>
      <input
        placeholder="enter something"
        value={name}
        onChange={handleSetName}
        onKeyDown={handleKeybordEvent}
      />
      <button onClick={(e)=>handleButtonClick(e)}>submit</button>
       
      <select value={fruit} onChange={handleFruitChange}>
        <option value="apple">fruit</option>
      </select>
    </form>
  );
}
