import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserContext from './Context/userContext'
import ContextProvider from './Context/ContextProvider'
import Login from './login'
import Profile from './profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ContextProvider>
        <Login/>
        <Profile/>
      </ContextProvider>
    </>
  )
}

export default App
