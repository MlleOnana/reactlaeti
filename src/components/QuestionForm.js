import { useState } from "react";


function QuestionForm(){
    const [inputValue, setInputValue]= useState("posez votre question");

    return (
        <div>
            <textarea value={inputValue} onChange={(e)=>setInputValue(e.target.value)}/>
            <button onClick={()=>alert(inputValue)}>Alertez moi</button>
        </div>
    )
}
function handleSubmit(e){
    e.preventDefault();
    alert(e.target['my_input'].value)
}

export default QuestionForm