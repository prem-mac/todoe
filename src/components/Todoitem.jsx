import React from "react";
const Todoitem=(pro)=>{
    return(
        <li className="todo-item">
            <span>
             { pro.completed ? <></>:<input type="checkbox" />}
            <span>{pro.tex}</span>
            </span>
            <p>...</p>
            
        </li>
    );
};
export default Todoitem