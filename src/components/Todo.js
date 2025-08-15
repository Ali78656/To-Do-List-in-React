import React, { useState } from "react";
import styles from "./Todo.module.css";
import Items from "./Items";
const Todo = () => {
  // Tasks lists
  const [list, setList] = useState([]);
    // Input text
  const [input, setInput] = useState("");

  // Event-listerns
  const change = (e) => {
    setInput(e.target.value);
  };
  const submit = (e) => {
  e.preventDefault();
  
  if (input.trim() === "") {
    // If input is empty or only contains spaces, don't allow submission
    alert("Please enter a task before submitting.");
    return;
  }

    const task = {
      id: Math.round(Math.random() * 100),
      name: input,
      status: "pending",
    };
    const prevTasks = list;
    setList([...prevTasks, task]);
    setInput("");
  };
  const clearAll = () => {
    setList([]);
  };
  const markDone = (id) => {
    const updatedList = list.map((element) => {
      if (element.id === id) element.status = "completed";
      return element ;
    });
    setList(updatedList);
  };
  const markDelete = (id) => {
    const updatedList = list.filter((element) => {
      return element.id !== id;
    });
    setList(updatedList);
  };

  return (
    <div className={styles.main}>
      <div className={styles.box}>
        <h1>Make Your To-Do List</h1>
        <div>
          <p>Add Your Items Here ✏️</p>
          <form>
            <input
              type="text"
              placeholder="Enter your tasks..."
              value={input}
              onChange={change}
            />
            <button onClick={submit}>Submit</button>
          </form>
        </div>
      </div>
      <h3>Your Tasks</h3>
      <ul>
        {list.map((element) => (
          <Items  key= {element} task={element} onDone={markDone} onDelete={markDelete} />
        ))}
      </ul>
      {list.length !== 0 && (
        <div >
          <button className={styles.clear} onClick={clearAll}>
            Clear All
          </button>
        </div>
      )}
    </div>
  );
};
export default Todo;
