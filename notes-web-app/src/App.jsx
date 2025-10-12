import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './modules/NavBar.jsx'
import Body from './modules/Body.jsx'
import Header from './modules/Header.jsx'

function App() {
    const [route,setRoute] = useState('')

  return (
      <>
        <NavBar setRoute={setRoute}></NavBar>
        <Header route={route} setRoute={setRoute}></Header>
        <Body route={route} setRoute={setRoute}></Body>
      </>
  )
}

export default App
