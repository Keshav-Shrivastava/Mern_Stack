import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [color, setColor] = useState("olive")

  return (
    <div className= "w-full h-screen duration-200" style={{backgroundColor: color}}>

      <div className="fixed  flex flex-wrap justify-center bottom-12 inset-x-0 px-2"> 
        <div className= "flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button 
          onClick={()=>setColor("red")}
          className="outline-none rounded-full text-white px-5 py-3 " style={{backgroundColor:"red", fontSize:"20px", fontWeight:"bold"}}>Red</button>
          <button 
          onClick={()=>setColor("yellow")}
          className="outline-none rounded-full text-white px-5 py-3 " style={{backgroundColor:"yellow",fontSize:"20px", fontWeight:"bold"}}>Yellow</button>
          <button 
          onClick={()=>setColor("pink")}
          className="outline-none rounded-full text-white px-5 py-3 " style={{backgroundColor:"pink",fontSize:"20px", fontWeight:"bold"}}>Pink</button>
          <button 
          onClick={()=>setColor("green")}
          className="outline-none rounded-full text-white px-5 py-3 " style={{backgroundColor:"green",fontSize:"20px", fontWeight:"bold"}}>Green</button>
          <button 
          onClick={()=>setColor("blue")}
          className="outline-none rounded-full text-white px-5 py-3 " style={{backgroundColor:"blue",fontSize:"20px", fontWeight:"bold"}}>Blue</button>
          <button 
          onClick={()=>setColor("orange")}
          className="outline-none rounded-full text-white px-5 py-3 " style={{backgroundColor:"orange",fontSize:"20px", fontWeight:"bold"}}>Orange</button>
          <button 
          onClick={()=>setColor("brown")}
          className="outline-none rounded-full text-white px-5 py-3 " style={{backgroundColor:"brown",fontSize:"20px", fontWeight:"bold"}}>Brown</button>
        </div>
      </div>

    </div>
  )
}

export default App
