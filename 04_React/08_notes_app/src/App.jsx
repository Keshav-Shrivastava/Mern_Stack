import React, { useState } from 'react'

function App() {

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  const [task, setTask] = useState([])
  

  const submitHandler = (e)=>{
    e.preventDefault();
    
    const copyTask = [...task];
    copyTask.push({title,details})
    setTask(copyTask)
    // console.log(task)

    setTitle('')
    setDetails('')
    
  }

  const deleteNode = (idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }

  return (
    <div className= 'h-screen lg:flex bg-black text-white' >

      <form onSubmit = {(e)=>{
        submitHandler(e);
      }}  
      className='flex lg:w-1/2 flex-col gap-6 px-15 py-15 items-start'>

         {/* First Heading  */}
      <h1 className='font-bold text-4xl'>Add Notes</h1>
      <input className='px-5 py-5 border-2 rounded w-full font-medium outline-none'
      type="text" 
      placeholder='Enter Notes Heading'
      value={title}
      onChange={(e)=>{
        setTitle(e.target.value)
      }}
       />

      <textarea className='p-5 border-2 rounded h-40 w-full font-medium outline-none'
      type="text" 
      placeholder='Write Details'
      value={details}
      onChange={(e)=>{
        setDetails(e.target.value)
      }}
       />

      <button className='bg-white text-black px-5 py-2 rounded w-full font-medium outline-none active:scale-98'>
        Add Notes
        </button>

      </form>


      <div className='lg:w-1/2 lg:border-l-2 p-15 '>
        <h1 className='font-bold text-4xl'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 mt-8 h-[90%] overflow-auto'>
          {task.map(function(elem,idx){

            return <div key = {idx} className="flex justify-between items-start flex-col relative bg-cover h-62 w-50 rounded-xl bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black p-5 ">
              <div>
                <h3 className=' text-2xl font-bold leading-tight'>{elem.title}</h3>
                <p className='leading-snug  px-0.5 py-0.5 lead font-medium text-gray-500'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteNode(idx)
              }}
               className='w-full py-1 bg-red-500 cursor-pointer active:scale-95 text-white text-xs font-bold rounded '>Delete</button>
            </div>
          }
          )}
        </div>
      </div>
    </div>

    
  )
}

export default App
