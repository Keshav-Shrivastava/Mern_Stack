import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(15)

  const addValue = () =>{
    setCount(count+1)
  }
  
  const removeValue = () =>{
    setCount(count-1)
  }

  return (
   <>
      <h1>First Project</h1>
      <h2>Counter Value: {count}</h2>
      <button 
      onClick={addValue}
      >Add Value {count}</button>
      <br />
      <button 
      onClick={removeValue}
      >Remove Value {count}</button>
      
   </>
  )
}

export default App
