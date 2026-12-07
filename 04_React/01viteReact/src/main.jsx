import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const another = React.createElement(
  'a',
  {href:"https://www.google.com",target:'_blank'},
  'click me to visit google'
)

createRoot(document.getElementById('root')).render(
  another
)
