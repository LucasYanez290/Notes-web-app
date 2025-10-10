import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './modules/NavBar.jsx'
import Body from './modules/Body.jsx'

function App() {

  return (
    <div className="Template">
        <NavBar></NavBar>
        <Body></Body>
    </div>
  )
}

export default App
