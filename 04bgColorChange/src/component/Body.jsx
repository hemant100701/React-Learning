import React, { useState } from 'react'

const Body = () => {
  const [color,SetColor] = useState('orange');

  const ChangeColor = (color)=>{
    SetColor(color);
  }
  return (
    <>
      <div className='h-lvh w-screen flex justify-center' style={{backgroundColor:color}}>
        <div className='bg-amber-300 fixed bottom-12 rounded-3xl p-3'>
          <div className='bg-white flex-wrap justify-center rounded-3xl'>
              <button onClick={()=>{ChangeColor('red')}} className='bg-red-600 rounded-2xl text-red-500 p-3 m-1'>Red</button>
              <button onClick={()=>{ChangeColor('blue')}} className='bg-blue-400 rounded-2xl text-blue-300 p-3 m-1'>Blue</button>
              <button onClick={()=>{ChangeColor('yellow')}} className='bg-yellow-400 rounded-2xl text-yellow-300 p-3 m-1'>Yellow</button>
          </div>
          
        </div>
        
      </div>
    </>
  )
}

export default Body
