import { useState } from 'react';
import {useToDo} from '../ToDoContext/index'

export default function ToDoForm() {
    const [Todo,setToDo] = useState('');
    const {AddToDo} = useToDo();

    const add = (e)=>{
      e.preventDefault();
      if(!Todo) return;
      AddToDo({ToDo:Todo,completed:false});
      setToDo('');
    }

  return (
    <div>
      <form onSubmit={add} className='flex'>
        <input 
        type="text" 
        value = {Todo}
        placeholder='Write ToDo...'
        className='w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5'
        onChange={(e)=>setToDo(e.target.value)}
        />
        <button
        type='submit'
        className='rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0'
        >Add</button>
      </form>
    </div>
  )
}
