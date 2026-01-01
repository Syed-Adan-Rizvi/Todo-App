

import { useState } from "react";
import"./Search.css"

function Search({arroftobj}){

    let [searchinput,setSearchinput] = useState("");

    let [searchresult,setSearchresult] = useState([]);

    function searchfun(){
        let result = arroftobj.filter((t)=> t.taskvalue.toLowerCase().includes(searchinput.toLowerCase()));
        setSearchresult(result);
        setSearchinput("");
    }

     function editfun(idofedit){

         let update =[...searchresult];
            update.forEach(obj => {
                if(obj.id == idofedit){
                    // setIsreadonly(false); 
                    obj.read = false;
                    obj.show = false
                    // setShowbtn(false)  ;
                }

            });

            setSearchresult(update);

    }

    function onchangeoftask(idofobj, event){
            let update =[...searchresult];
            update.forEach(obj => {
                if(obj.id == idofobj){
                    obj.taskvalue = event.target.value
                }

            });

            setSearchresult(update);
        }


    function savefun(idofsave){

        let update =[...searchresult];
            update.forEach(obj => {
                if(obj.id == idofsave){
                    // setIsreadonly(true);
                    obj.read = true;
                    obj.show = true
                    // setShowbtn(true);
                }

            });

            setSearchresult(update);

        
    }


    function checkfun(idofobjcheck,event){
        let update = [...searchresult];
        update.forEach(obj => {
            if(obj.id == idofobjcheck){
                // setIscheck(pre => !pre)
                obj.checkvalue = !obj.checkvalue
            }


        });

        // let copyoftask = update;


        setSearchresult(update);
        setCompletetask(update);
        removefun(idofobjcheck)

    }

    function removefun(id){
        let update = searchresult.filter((f)=>(f.id !== id));
        setSearchresult(update);
    }

    function enterbtn(e){
        if(e.key==="Enter"){
            searchfun();
        }
    }




    return(
        <>

            <div className="search-sec-wraper">
                <input
                    className="search"
                    type="text"
                    placeholder="Search Task..."
                    value={searchinput}
                    onChange={(e)=>setSearchinput(e.target.value)}
                    onKeyDown={(e)=>enterbtn(e)}

                />

                <button onClick={()=>searchfun()} className="search-btn">🔍</button>
            </div>

            {searchresult.length == 0 ? (<div><h2>NO Task Found 😔 </h2></div>):(
                searchresult.map((t)=>(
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
                ))
            )}
        </>
    )
}

export default Search;