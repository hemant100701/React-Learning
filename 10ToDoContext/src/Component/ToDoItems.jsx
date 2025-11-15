import { useState } from "react";
import {useToDo} from '../ToDoContext/ToDoContext'

//console.log(useToDo);

export default function ToDoItems({Todo}) {
    const [isToDoEditable,setIsToDoEditable] = useState(false);
    const [Todomsg,setTodomsg] = useState(Todo.ToDo);
    const {UpdateToDo,DeleteToDo,toggleComplete} = useToDo();

    const edit = ()=>{
        UpdateToDo(Todo.id, {...Todo, ToDo:Todomsg});
        setIsToDoEditable(false);
    }

    const toggle = ()=>{
        toggleComplete(Todo.id);
    }
  return (
    <div
      className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${Todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"}`}
    >
        <input type="checkbox" 
        className='cursor-pointer'
        checked={Todo.completed}
        onChange={toggle}
        />
        <input type="text" 
        className={`border outline-none w-full bg-transparent rounded-lg ${isToDoEditable ? "border-black/10 px-2" : "border-transparent"}`}
        value={Todomsg}
        onChange={(e) => setTodomsg(e.target.value)}
        readOnly={!isToDoEditable}
        />
        <button
        className='inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50'
        onClick={() => {
            if (Todo.completed) return
            if (isToDoEditable) {
                edit()
            }else setIsToDoEditable((prev) => !prev)
        }}
        disabled={Todo.completed}
        >{isToDoEditable ? "📁": "✏️"}</button>
        <button
        className='inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0'
        onClick={() => DeleteToDo(Todo.id)}
        >❌</button>
    </div>
  )
}
