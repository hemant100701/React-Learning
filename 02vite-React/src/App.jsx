import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [counter, setCount] = useState(15);


  const addValue = ()=>{
    //counter = counter+1;
    // setCount(counter+1);
    // setCount(counter+1);
    // setCount(counter+1);
    // setCount(counter+1); 
    //batching is happening.

    // setCount((previousValue)=>{return previousValue+1});
    // setCount((previousValue)=>{return previousValue+1});
    // setCount((previousValue)=>{return previousValue+1});

  }

  const removeValue = ()=>{
    //counter = counter+1;
    setCount(counter-1);
  }

  return (
    <>
        <h1>Vite02 React App {counter}</h1>
        <h3>Counter Value : {counter}</h3>
        <button onClick={addValue}>Add Value</button> {' '}
        <button onClick={removeValue}>Remove Value </button>
        <footer>footer {counter}</footer>

    </>
  )
}

export default App
