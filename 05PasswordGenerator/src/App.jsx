import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setlength] = useState(8);
  const [AllowNumeric, setNumeric] = useState(false);
  const [AllowCharacter, setcharacter] = useState(false);
  const [password, SetPassword] = useState("ABC");

  // const Numeric = ()=>{
  //   setNumeric((prev)=>{!prev});
  // }

  // const Character = ()=>{
  //   setcharacter((prev)=>{!prev});
  // }
  
  const GeneratePassword = useCallback(()=>{
    console.log(`Number is :${AllowNumeric}`);
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if(AllowNumeric) 
    {
      str = str+"0123456789";
      console.log(AllowNumeric);
    }
    if(AllowCharacter) str = str+"!@#$%^&*(){}[]/";
  
    let pass = "";
    for(let i = 0;i<length;i++)
    {
      let j = Math.floor(Math.random()*(str.length+1));
      pass = pass+str.charAt(j);
    }
    SetPassword(pass);
  },[length,AllowCharacter,AllowNumeric]);

  useEffect(()=>{  
    GeneratePassword();
  },[length,AllowNumeric,AllowCharacter]);

  const PasswordRef = useRef(null);
  const CopyPassword = ()=>{
    window.navigator.clipboard.writeText(password);
    PasswordRef.current?.select();
  }

  
  return (
    <>
    <div className='h-1vh w-screen flex justify-center p-3'>
      <div className=' max-w-md w-full p-3 rounded-lg bg-gray-400 text-orange-300'>
          <h1 className='text-white text-center my-3'>Generate Password</h1>
        <div className='flex bg-yellow-50 rounded-lg overflow-hidden shadow mb-4'>
          <input 
          type="text" 
          value = {password}
          className='outline-none w-full py-1 px-3'
          placeholder='Password'
          readOnly
          ref = {PasswordRef}
          />
          <button className=' outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0' onClick={CopyPassword}>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range" 
            min = {6}
            max={50}
            value = {length}
            className='cursor-pointer'
            onChange={(e)=>{return setlength(e.target.value)}}  // e represent the event and the e.target represent the element that trigger the event and e.target.value gives its value.
            />
            <label htmlFor="length">length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox" 
            value = {AllowNumeric}
            defaultChecked = {AllowNumeric}
            onChange={() => setNumeric(prev => !prev)}  // its return the value after changing the prev value.
            />
            <label htmlFor="AllowNumeric">Number</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox" 
            value = {AllowCharacter}
            defaultChecked = {AllowCharacter}
            onChange={() => setcharacter(prev => !prev)}
            />
            <label htmlFor="AllowCharacter">Character</label>
          </div>
        </div>
      </div>
      
    </div>
    </>
  )
}

export default App
