import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react';



// const ReactElement = {
//     type:'a',
//     props:{
//         href:'https://google.com',
//         target:'_blank'
//     },
//     children:'click to visit the Google'
// };

const reactElement = React.createElement(
  'a',
  {href:'https://google.com', target : '_blank'},
  'click to visit the google'
)

// const AreactElement = (
//   <h1>Hi this is the React Element</h1>
// )

createRoot(document.getElementById('root')).render(
  //AreactElement
  //reactElement
  <App/>
)
