import axios from 'axios';
import React, { useState } from 'react'

const App = () => {

  const [data, setData] = useState([]);
  

  const getData = async ()=>{
    const response = await axios.get('https://picsum.photos/v2/list')

    setData(response.data);
    console.log(response.data)
    
  }

  return (
    <div>
      <button onClick={getData}>Get Data</button>
      <div>
        {data.map(function(elem){

          return <h3>Hello {elem.author}</h3>
        })}


      </div>
    </div>
  )
}

export default App
