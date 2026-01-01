import React from "react"
import { useState } from "react"
import "./Addtodo.css"
import Item from "../item/Item" // import Item from "./Item"




function Addtodo({add,arrofobj ,setArrofobj,setCompletetask}){

   

    let [inputtask,setInputtask] = useState("");

    function addbtn(){

        add(inputtask);
        setInputtask("");
    }

    function handleKeyDown(e) {
    if (e.key === "Enter") {
      addbtn(); // 👈 Handle Enter key press
    }
  }

    return(
        <>
        <div className="add-sec-wraper">
            <div className="input-wraper">
                
                <input 
                className="enter-task"
                type="text"
                placeholder="Enter Task..."
                value={inputtask}
                onChange={(e)=>{setInputtask(e.target.value)}}
                onKeyDown={handleKeyDown}

                />

                <button onClick={()=>addbtn()} className="add-btn">Add</button>
            </div>

                <Item arrofobj={arrofobj} setArrofobj={setArrofobj} setCompletetask={setCompletetask}/>

        </div>
        </>
    )
}

export default Addtodo;