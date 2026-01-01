import React from "react";
import { useState } from "react";
import "./Item.css"

function Item({arrofobj,setArrofobj,setCompletetask}){

    // let [ischeck,setIscheck] = useState(false);

    // let [isreadonly,setIsreadonly] = useState(true);

    // let [showbtn,setShowbtn] = useState(true)

    function editfun(idofedit){

         let update =[...arrofobj];
            update.forEach(obj => {
                if(obj.id == idofedit){
                    // setIsreadonly(false); 
                    obj.read = false;
                    obj.show = false
                    // setShowbtn(false)  ;
                }

            });

            setArrofobj(update);

    }

    function onchangeoftask(idofobj, event){
            let update =[...arrofobj];
            update.forEach(obj => {
                if(obj.id == idofobj){
                    obj.taskvalue = event.target.value
                }

            });

            setArrofobj(update);
        }


    function savefun(idofsave){

        let update =[...arrofobj];
            update.forEach(obj => {
                if(obj.id == idofsave){
                    // setIsreadonly(true);
                    obj.read = true;
                    obj.show = true
                    // setShowbtn(true);
                }

            });

            setArrofobj(update);

        
    }


    function checkfun(idofobjcheck,event){
        let update = [...arrofobj];
        update.forEach(obj => {
            if(obj.id == idofobjcheck){
                // setIscheck(pre => !pre)
                obj.checkvalue = !obj.checkvalue
            }


        });

        // let copyoftask = update;


        setArrofobj(update);
        setCompletetask([...update,update]);
        removefun(idofobjcheck)

    }

    function removefun(id){
        let update = arrofobj.filter((f)=>(f.id !== id));
        setArrofobj(update);
    }




    return(
        <>
            {arrofobj.map((t)=>(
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

export default Item;