import { useState } from 'react'
import './App.css'
import NavBar from './modules/NavBar.jsx'
import Body from './modules/Body.jsx'
import Header from './modules/Header.jsx'

function App() {
    const [route,setRoute] = useState({route: ''})
    const [userFolders, setUserFolders] = useState([]);
    const [directoryPath, setDirectoryPath] = useState([]);
    const [currentFolder, setCurrentFolder] = useState({name:null});
    const [currentNote, setCurrentNote] = useState({title:''})
    const [currentIcon, setCurrentIcon] = useState('pinned');
    const [pinnedNotes, setPinnedNotes] = useState([])

  return (
      <>
        <NavBar setRoute={setRoute} userFolders={userFolders} setUserFolders={setUserFolders}
                setDirectoryPath={setDirectoryPath} setCurrentFolder={setCurrentFolder} currentFolder={currentFolder}
                pinnedNotes={pinnedNotes} setCurrentNote={setCurrentNote} setCurrentIcon={setCurrentIcon}></NavBar>

        <Header route={route} setRoute={setRoute} directoryPath={directoryPath} currentNote={currentNote}
                currentIcon={currentIcon} setCurrentIcon={setCurrentIcon} setPinnedNotes={setPinnedNotes}
                pinnedNotes={pinnedNotes} userFolders={userFolders} setUserFolders={setUserFolders}
                currentFolder={currentFolder} setCurrentFolder={setCurrentFolder}></Header>

        <Body route={route} setRoute={setRoute} currentFolder={currentFolder} currentNote={currentNote}
                setCurrentNote={setCurrentNote} setCurrentIcon={setCurrentIcon} setDirectoryPath={setDirectoryPath}
                directoryPath={directoryPath} userFolders={userFolders}></Body>
      </>
  )
}

export default App
