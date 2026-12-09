import { Bookmark } from 'lucide-react';
import React from 'react'



function Card() {
  return (
    
    
      <div className='cards'>
        <div className='top'>
          <div className='image'> <img src="https://images.icon-icons.com/1195/PNG/512/1490889698-amazon_82521.png" alt="" /> </div>
          <button>Save<Bookmark size={13}/></button>
        </div>
        <div className='center'>
          <h3>Amazon <span>5 days ago</span></h3>
          <h2>Senior UI/UX Designer</h2>
          <div className='tag'>
           <h4><span className='part'>Part Time</span> <span className='senior'>Senior Level</span></h4> 
          </div>
        </div>

        <hr />
        <div className='bottom'>
          
          <div>
            <h2>$ 120/hr</h2>
            <h3>Mumbai, India</h3>
          </div>
             <div><button>Apply Now</button></div>
         </div>
      </div>
    
 
  )
}

export default Card
