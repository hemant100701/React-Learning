import React from 'react'

const Button = ({col}) => {
  return (
    <div style={{display:'inline-block',backgroundColor:col}}>
      <button onClick = {()=>{ChangeColor(col)}} style={{background:col,color:'white'}} className='p-3 m-2 rounded-md'>{col}</button>
    </div>
  )
}

export default Button
