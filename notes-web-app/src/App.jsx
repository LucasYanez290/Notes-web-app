import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './modules/NavBar.jsx'
import Body from './modules/Body.jsx'
import Header from './modules/Header.jsx'

function App() {

  return (
      <>
        <NavBar></NavBar>
        <Header></Header>
        <Body></Body>
      </>
  )
}

export default App
