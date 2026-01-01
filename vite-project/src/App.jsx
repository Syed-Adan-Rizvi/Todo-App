import { useState } from "react";
import "./App.css";
import Addtodo from "./assets/components/addtodo/Addtodo";
// import Item from './assets/components/item/item'
import Search from "./assets/components/search/Search";
import CompleteTask from "./assets/components/completetask/CompleteTask";

function App() {
  let [arrofobj, setArrofobj] = useState([]);

  let [completedtask, setCompletetask] = useState([]);

  function add(text) {
    if (text.trim() == "") return;

    let element = {
      id: Date.now(),
      taskvalue: text,
      checkvalue: false,
      read: true,
      show: true,
    };

    setArrofobj([...arrofobj, element]);
  }

  //  setCompletetask(completedtask.filter((c)=>c.checkvalue == true ));

  return (
    <>
      <header className="head">
        <h2>TO-DO APP</h2>
      </header>

      <section className="sec">
        <div className="add-component">
          <Addtodo
            add={add}
            arrofobj={arrofobj}
            setArrofobj={setArrofobj}
            setCompletetask={setCompletetask}
          />
        </div>

        <div className="search-component">
          <Search arroftobj={arrofobj} />
        </div>

        <div className="complete">
          <h2>Completed Tasks Shows Here</h2>
          <CompleteTask
            completedtask={completedtask}
            setCompletetask={setCompletetask}
          />
          {/* {completedtask.map((t)=>(

            ))} */}
        </div>
      </section>
    </>
  );
}

export default App;
