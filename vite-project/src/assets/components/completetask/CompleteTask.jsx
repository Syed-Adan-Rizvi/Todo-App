import React from "react";
import { useState } from "react";
import "./CompleteTask.css"

function CompleteTask({completedtask,setCompletetask}){

    // let [ischeck,setIscheck] = useState(false);

    // let [isreadonly,setIsreadonly] = useState(true);

    // let [showbtn,setShowbtn] = useState(true)

    function editfun(idofedit){

         let update =[...completedtask];
            update.forEach(obj => {
                if(obj.id == idofedit){
                    // setIsreadonly(false); 
                    obj.read = false;
                    obj.show = false
                    // setShowbtn(false)  ;
                }

            });

            setCompletetask(update);

    }

    function onchangeoftask(idofobj, event){
            let update =[...completedtask];
            update.forEach(obj => {
                if(obj.id == idofobj){
                    obj.taskvalue = event.target.value
                }

            });

            setCompletetask(update);
        }


    function savefun(idofsave){

        let update =[...completedtask];
            update.forEach(obj => {
                if(obj.id == idofsave){
                    // setIsreadonly(true);
                    obj.read = true;
                    obj.show = true
                    // setShowbtn(true);
                }

            });

            setCompletetask(update);

        
    }


    function checkfun(idofobjcheck,event){
        let update = [...completedtask];
        update.forEach(obj => {
            if(obj.id == idofobjcheck){
                // setIscheck(pre => !pre)
                obj.checkvalue = !obj.checkvalue
            }
        });

        setCompletetask(update);
    }

    function removefun(id){
        let update = completedtask.filter((f)=>(f.id !== id));
        setCompletetask(update);
    }




    return(
        <>
            {completedtask.filter((c)=>c.checkvalue == true ).map((t)=>(
                    <div className="item-wraper" key={t.id}>
                        <input 
                            className="check"
                            type="checkBox"
                            checked={t.checkvalue}
                            onChange={(e)=>checkfun(t.id,e)}
                        />

                        <input 
                        className = {t.checkvalue? "completetask":"task"}
                        type="text" 
                        readOnly={t.read}
                        value={t.taskvalue}
                        onChange={(e)=>onchangeoftask(t.id,e)}

                        />


                        {t.show? (<button onClick={()=>editfun(t.id)} className="edit-btn">🖋️</button>):(<button onClick={()=>savefun(t.id)} className="save-btn">📁</button>)}
                        
                        <button onClick={()=> removefun(t.id)} className="remove-btn">❌</button>



            </div>
            ))}
            
        </>
    )
}

export default CompleteTask;