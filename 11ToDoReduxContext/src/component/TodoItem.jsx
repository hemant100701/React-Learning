import React from 'react'
import { useDispatch,useSelector } from "react-redux";
import { removeTodo } from "../features/Todo/TodoSlice";
import { useState } from "react";


function TodoItem() {
  const todos = useSelector((state)=>state.todos);
  const dispatch = useDispatch();
  return (
    <div>
        {
        todos.map((todo)=>(
        <div key={todo.id} className='flex items-center justify-center gap-2 my-2'>
            <li key={todo.id} className='bg-white no-underline p-2 rounded-2xl'>
                {todo.text}
            </li>
            <button  onClick={()=>dispatch(removeTodo(todo.id))} className=' text-red-500 bg-gray-100 text-2xl hover:cursor-alias mx-1 p-1 rounded-2xl'>X</button>
        </div>
    ))}
    </div>
  )
}

export default TodoItem
