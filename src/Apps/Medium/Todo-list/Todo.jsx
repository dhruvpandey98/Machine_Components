import { useState } from 'react';
import './Todo.css';

function Todo() {
  const [input,setinput]=useState("")
  const [Todo,setTodo]=useState([])
  function addTask(){
    if (input.trim() === "") return;
    setTodo([...Todo,input]);
    setinput("");
  }
  return (
    <div>
        <h1>To-do List</h1>
        <input type='text' placeholder='Enter text' value={input} onChange={(e) => setinput(e.target.value)
        } />
        <button onClick={addTask}>Add</button>
        {Todo.map((item, index) => (
          <div key={index}>
            <h3>{item}</h3>
          </div>
        ))} 
    </div>
  )
}

export default Todo
