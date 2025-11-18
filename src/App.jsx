import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Content from './components/Content'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Login></Login>
      <Content></Content>
    </>
  )
}

export default App
