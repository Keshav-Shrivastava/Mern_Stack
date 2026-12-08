import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [charAllowed, setCharAllowed] = useState(false)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [password, setPassword] = useState("")

  // Use Ref Hook
  const passwdRef = useRef(null)

  const passwordGenerator = useCallback(()=>{
    let passwd = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed){
      str += "1234567890"
    }

    if(charAllowed){
      str += "!@#$%^&*()_+=-{}[]:/?.><,|\|\/*"
    }

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random()*str.length+1)
      passwd += str.charAt(char)
    }

    setPassword(passwd)


  }, [length, charAllowed, numberAllowed])

  const copyPasswordToClipboard = useCallback(()=>{
    passwdRef.current.select()
    window.navigator.clipboard.writeText(password)
  })

  useEffect(()=>{
    passwordGenerator()
  }, [length, charAllowed, numberAllowed, passwordGenerator])



  return (
    <>
      <div className= 'w-full max-w-xl h-40 mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
        <h1 className= "text-white text-center mb-2">Password Generator</h1>

        <div className= "flex shadow rounded-lg overflow-hidden mb-4 h-10 py-1">
          <input type="text" 
          value={password}
          className="outline-none w-full py-1 px-3 bg-amber-50 h-10"
          placeholder="Password"
          readOnly
          ref={passwdRef}


          />

        <button
        onClick={copyPasswordToClipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 h-10'
        >copy</button>
        
    </div>
      <div className='flex text-sm gap-x-2'>
      <div className='flex items-center gap-x-1'>
        <input type="range"
        min={6}
        max={100} 
        value={length}
        className='cursor-pointer'
        onChange={(e)=>{setLength(e.target.value)}}
        />
        <label>Length: {length}</label>
      </div>
      <div className="flex items-center gap-x-1">
      <input type="checkbox"
      defaultChecked = {numberAllowed}
      onChange={()=>{setNumberAllowed((prev)=>!prev)
      }}
      />
      <label>Numbers</label>
      </div>
      <div className="flex items-center gap-x-1">
          <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                  setCharAllowed((prev) => !prev )
              }}
          />
          <label>Characters</label>

          </div>
        </div>
        
       </div>
    </>
  )
}

export default App
