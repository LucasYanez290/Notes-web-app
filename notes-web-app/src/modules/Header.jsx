import {BsPinAngle, BsPinAngleFill} from "react-icons/bs";
import {MdOutlineMoreHoriz} from "react-icons/md";
import {IoPersonCircle} from "react-icons/io5";
import {useEffect, useState} from "react";
import { HiMiniTrash } from "react-icons/hi2";
import '../styles/Header.css'


function Header ({route, setRoute, directoryPath, currentNote, currentIcon, setCurrentIcon, setPinnedNotes, pinnedNotes, userFolders
                     , setUserFolders, currentFolder, setCurrentFolder}) {

    const toggleIcon = () => {
        if (!currentNote.pinned){
            setCurrentIcon('pinned')
            currentNote.pinned = true
            setPinnedNotes(
                [
                    ...pinnedNotes,
                    currentNote
                ]
            )
        }else {
            setCurrentIcon('unpinned')
            currentNote.pinned = false
            const newPinnedNotes = pinnedNotes.filter( function(note) {
                 return note.id !== currentNote.id
            })
            setPinnedNotes(newPinnedNotes)
        }
    };

    const noteRouter = () => {

        if(confirm("Are you sure, note will be deleted permanently")){
            setRoute({route:'folder'});
            const parentFolder = userFolders.find((folder) => {
               return  folder.id === currentNote.parentFolderID
            })
            parentFolder.notes = parentFolder.notes.filter(note => note !== currentNote)

            const newPinnedNotes = pinnedNotes.filter( function(note) {
                return note !== currentNote
            })
            setPinnedNotes(newPinnedNotes)
        }

    }

    const folderRouter = () => {
        if(confirm("Are you sure, folder and all notes inside will be deleted permanently")){
            const newPinnedNotes = [...pinnedNotes]
            const deletedNotes = currentFolder.notes
            const filteredPinnedNotes = deletedNotes.reduce(function(previousValue, currentValue){
                return previousValue.filter(note => note !== currentValue)
            }, newPinnedNotes)

            const newUserFolders = userFolders.filter(function(folder) {
                return folder !== currentFolder
            })
            setUserFolders( newUserFolders )
            setPinnedNotes( filteredPinnedNotes )

            if(userFolders.length > 1){
                setCurrentFolder(newUserFolders[0])
                setRoute({route:'folder'});
            } else {
                setCurrentFolder({name:null})
                setRoute({route:''})
            }
        }
    }


    const showIcon = () => {
        if( route.route === 'note') {
            return (
                <>
                {currentIcon === 'unpinned' ? (
                    <BsPinAngle className="icon pin-icon clickable-icon" size={17} title={"Pin Note"} onClick={toggleIcon} />
                ) : (
                    <BsPinAngleFill className="icon pin-icon clickable-icon" size={17} title={"Unpin Note"} onClick={toggleIcon} />
                )}
                    <HiMiniTrash className="icon clickable-icon trash-icon" size={20} title="Delete Note" onClick={noteRouter}></HiMiniTrash>
                </>
            )
        } else if( route.route === 'folder') {
            return (
                <HiMiniTrash className="icon clickable-icon trash-icon" size={20} title="Delete folder" onClick={folderRouter}></HiMiniTrash>
            )
        }

    }


    return (
        <header className="Header">
            <section className="Header-title-section">{directoryPath}</section>
            <span className="gap-filler"></span>
            <section className="Header-options-section">
                {showIcon()}
                <MdOutlineMoreHoriz className="icon more-icon clickable-icon" size={20} />
                <IoPersonCircle className="icon clickable-icon" size={27} />
            </section>
        </header>
    )


}

export default Header;