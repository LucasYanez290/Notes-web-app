import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './modules/NavBar.jsx'
import Body from './modules/Body.jsx'
import Header from './modules/Header.jsx'

function App() {
    const [route,setRoute] = useState('')
    const [userFolders, setUserFolders] = useState([]);
    const [directoryPath, setDirectoryPath] = useState([]);
    const [currentFolder, setCurrentFolder] = useState({});

  return (
      <>
        <NavBar setRoute={setRoute} userFolders={userFolders} setUserFolders={setUserFolders}
                setDirectoryPath={setDirectoryPath} setCurrentFolder={setCurrentFolder}></NavBar>
        <Header route={route} setRoute={setRoute} directoryPath={directoryPath}></Header>
        <Body route={route} setRoute={setRoute} currentFolder={currentFolder}></Body>
      </>
  )
}

export default App
