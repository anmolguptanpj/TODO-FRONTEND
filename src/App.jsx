import React from 'react'
import { useState } from 'react';

function App() {
    const[todo,setTodo]=useState('');
    const[todos,setTodos]=useState([]);

   

    async function handleAddTodo() {
        try {
             if (todo.trim() === '') return;
            const newTodo = {title : todo,completed:false};
            const response = await fetch("http://localhost:8000/todos",{
                method:'POST',
                headers:{
                    'Content-type':'application/json'
                },
                body:JSON.stringify(newTodo)
            });

            const data = await response.json();
            console.log(data);
            setTodos([...todos,data]);
            setTodo('')

        } catch (error) {
            console.error("Error sending Data",error)
            
        }
        
    }

  return (
    <div>
        <textarea
        value={todo}
        onChange={(e)=>setTodo(e.target.value)}
        
        
        ></textarea>
        <button onClick={handleAddTodo}>Add todo</button>

        <ul>
            {todos.map((t,index)=>(<li key={index}>{t.title}</li>))}
        </ul>
    </div>
  )
}

export default App