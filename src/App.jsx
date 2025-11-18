import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Content from './components/Content'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App() {
  const [count, setCount] = useState(0)

  return (
   <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/content" element={<Content />} />
      </Routes>
    </Router>
  )
}

export default App
