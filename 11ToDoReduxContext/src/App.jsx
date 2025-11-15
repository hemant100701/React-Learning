import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Provider } from 'react-redux'
import {store} from './app/store'
import Todoform from './component/Todoform'
import TodoItem from './component/TodoItem'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store = {store}>
      <Todoform/>
      <TodoItem/>
    </Provider>
  )
}

export default App
