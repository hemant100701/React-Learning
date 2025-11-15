import React from 'react';
import { useDispatch } from "react-redux";
import { addTodo } from "../features/Todo/TodoSlice";
import { useState } from "react";


export default function Todoform() {
    const [text,settext] = useState('');

    const dispatch = useDispatch();
    const handleInput = (e)=>{
      e.preventDefault();
      dispatch(addTodo(text));
      settext('');
    }


  return (
    <>
    <div className='bg-gray-300 flex justify-center items-center '>
      <form onSubmit={handleInput}>
        <input
         type = 'text'
         placeholder='Write Todo....'
         className=' bg-white border-2 rounded-2xl p-2'
         value={text}
         onChange={(e)=>settext(e.target.value)}
        />
        <button type='submit' className='bg-blue-400 hover:cursor-alias m-2 p-2 rounded-2xl'>Submit</button>
      </form>
    </div>
    </>
  )
}
