import {BsPinAngle, BsPinAngleFill} from "react-icons/bs";
import {MdOutlineMoreHoriz} from "react-icons/md";
import {IoPersonCircle} from "react-icons/io5";
import { HiMiniTrash } from "react-icons/hi2";
import '../styles/Header.css'
import {folderIcon} from '../Utils/UsefulIcons.jsx'
import { IoMenu } from "react-icons/io5";


function Header ({route, setRoute, directoryPath, currentNote, currentIcon, setCurrentIcon, setPinnedNotes, pinnedNotes, userFolders
                     , setUserFolders, currentFolder, setCurrentFolder, setDirectoryPath, setDisplayNavBar}) {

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
            setDirectoryPath([
                folderIcon,
                parentFolder.name
            ])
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
                setDirectoryPath([
                    folderIcon,
                    newUserFolders[0].name
                ])
                setRoute({route:'folder'});
            } else {
                setCurrentFolder({name:null})
                setRoute({route:''})
                setDirectoryPath(['Home'])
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

    const showNavBar = () => {
        setDisplayNavBar(true)
    }


    return (
        <header className="Header">
            <section className="Header-title-section">
                <IoMenu className="icon menu-icon clickable-icon" size={30} onClick={showNavBar} />
                <span className="Header-title-section-directory-path">
                {directoryPath}
                </span>
            </section>
            <span className="gap-filler"></span>
            <section className="Header-options-section">
                {showIcon()}
                <MdOutlineMoreHoriz className="icon more-icon clickable-icon disabled" size={20} />
                <IoPersonCircle className="icon clickable-icon disabled" size={27} />
            </section>
        </header>
    )


}

export default Header;