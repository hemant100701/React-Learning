import React from 'react'

const card = ({username = 'Hemendra', image}) => {
    console.log(username);
  return (
    <div>
      <img src={image} />
      <h2 className='text-2xl bg-amber-200 p-2 rounded'>Card of {username} Photos</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
    </div>
  )
}

export default card
