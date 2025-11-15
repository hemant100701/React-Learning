import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {ToDoContextProvider} from "./ToDoContext"
import { useEffect } from 'react'
import { ToDoForm, ToDoItems } from './Component'
console.log("ToDoContextProvider:", ToDoContextProvider);
console.log("ToDoForm:", ToDoForm);
console.log("ToDoItems:", ToDoItems);


function App() {
  const [ToDos, setToDos] = useState([]);

  const AddToDo = (ToDo)=>{
    setToDos((prev)=>[{id:Date.now(), ...ToDo},...prev]); // ...todo → spreads all properties from the toDo object into this new object.
  }

  const DeleteToDo = (id)=>{
      setToDos((prev)=>prev.filter((Todo)=>id!==Todo.id));
  }

  const UpdateToDo = (id,ToDo)=>{
    setToDos((prev)=>prev.map((prevToDo)=>id===prevToDo.id?{...prevToDo,...ToDo}:prevToDo));
  }

  const toggleComplete = (id)=>{
    setToDos((prev)=>prev.map((prevTodo)=>prevTodo.id===id?{...prevTodo,completed:!prevTodo.completed}:prevTodo))
  }
  useEffect(()=>{
    const todos = JSON.parse(localStorage.getItem('ToDos'));
    if(todos && todos.length>0)
    {
      setToDos(todos);
    }
  },[])

  useEffect(()=>{
    localStorage.setItem('ToDos',JSON.stringify(ToDos));
  },[ToDos])

  return (
    <ToDoContextProvider value = {{ToDos,AddToDo,UpdateToDo,DeleteToDo,toggleComplete}}>
      <div className="bg-[#172842] min-h-screen py-8">
            <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                <div className="mb-4">
                    {/* Todo form goes here */} 
                    <ToDoForm />
                </div>
                <div className="flex flex-wrap gap-y-3">
                    {/*Loop and Add TodoItem here */}
                    {ToDos.map((todo) => (
                      <div key={todo.id}
                      className='w-full'
                      >
                        <ToDoItems Todo={todo} />
                      </div>
                    ))}
                </div>
            </div>
        </div>
    </ToDoContextProvider>
  )
}

export default App
