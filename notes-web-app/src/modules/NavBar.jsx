import '../styles/NavBar.css'
import MainSection from './MainSection.jsx'
import { PiBookOpenText } from "react-icons/pi";
import { FaCircle } from "react-icons/fa";
import Footer from './Footer.jsx'
import { FaPlus } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import UserPins from "./UserPins.jsx";
import { FaFolder } from "react-icons/fa6";
import {useEffect, useRef, useState} from "react";
import UserFolders from "./UserFolders.jsx";

function NavBar ({setRoute, userFolders, setUserFolders, setDirectoryPath, setCurrentFolder, currentFolder, pinnedNotes,
                     setCurrentNote, setCurrentIcon, displayNavBar, setDisplayNavBar}) {

    const [display, setDisplay] = useState(false);
    const [newFolder, setNewFolder] = useState('');
    const inputRef = useRef(null);

    const folderCreationStyle = {
        display: display ? "flex" : "none"
    }

    const KeyDownHandler = (event) => {
        if(event.key === 'Enter'){
            if(newFolder.trim() !== ''){
                setDisplay(false);
                setUserFolders([...userFolders,
                    {
                        id:userFolders.length,
                        name: newFolder,
                        notes: []
                    }
                ]);
            }else {
                alert("Folders must have a name");
            }
            setNewFolder('');
        } else if(event.key === 'Escape'){
            setDisplay(false);
            setNewFolder('');
        }
    }

    const onBlurHandler = () => {
        setDisplay(false);
        setNewFolder('');
    }

    const changeHandler = (event) => {
      setNewFolder(event.target.value);
    }

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, [display]);

    return (
    <div className={(displayNavBar) ?  "NavBar displayed" : "NavBar hidden"}>
        <header className="NavBar-header">
            <FaCircle className="circle-icon-1 icon" size={15}/>
            <FaCircle className="circle-icon-2 icon" size={15}/>
            <FaCircle className="circle-icon-3 icon" size={15}/>
            <PiBookOpenText className="icon" size={20}/>
            <span className="gap-filler"></span>
            <ImCross className="icon close-menu-icon clickable-icon" size={15} onClick={() => {setDisplayNavBar(false)}}></ImCross>
        </header>


        <section className="NavBar-main-section">
            <MainSection setRoute={setRoute} currentFolder={currentFolder} setCurrentNote={setCurrentNote} setDirectoryPath={setDirectoryPath}></MainSection>
        </section>

        <section className="NavBar-pined-section">
            <span className="NavBar-pined-section-title">Pinned Notes</span>
            <UserPins setRoute={setRoute} pinnedNotes={pinnedNotes} setCurrentNote={setCurrentNote} setCurrentIcon={setCurrentIcon}></UserPins>
        </section>

        <section className="NavBar-folders-section">
            <div className="NavBar-folders-section-header">
                <span className="NavBar-folders-section-title">My Folders</span>
                    <span className="gap-filler"></span>
                    <FaPlus className="icon plus-icon" size={15} title="New Folder" onClick={() => setDisplay(true)}/>
            </div>
            <UserFolders setRoute={setRoute} userFolders={userFolders} setDirectoryPath={setDirectoryPath}
                         setCurrentFolder={setCurrentFolder}></UserFolders>
            <div className="NavBar-folders-section-folder-creation" tabIndex={0} style={folderCreationStyle}>
                <FaFolder className="icon" size={15}></FaFolder>
                <input type="text" ref={inputRef}  className="NavBar-folders-section-text-input" placeholder="..." value={newFolder}
                onKeyDown={KeyDownHandler} onChange={changeHandler} onBlur={onBlurHandler} maxLength={45}></input>
            </div>
        </section>
        <span className="gap-filler"></span>
        <footer className="NavBar-footer">
            <Footer/>
        </footer>
    </div>
    );

}

export default NavBar;