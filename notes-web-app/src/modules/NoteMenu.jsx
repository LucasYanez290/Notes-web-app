import '../styles/NoteMenu.css'
import {LuArrowDownUp} from "react-icons/lu";
import NoteSnapshot from './NoteSnapshot.jsx'
import NotesSnapshots from "./NotesSnapshots.jsx";
import {useEffect, useState} from "react";

function NoteMenu({setRoute, currentFolder, setCurrentNote, setCurrentIcon, directoryPath}) {
    const [currentNotes, setCurrentNotes] = useState([])
    const [filterMode, setFilterMode] = useState(true)

    useEffect(() => {
        setCurrentNotes(currentFolder.notes)
        setFilterMode(true)
    }, [directoryPath]);

    const orderName = () => {
        if(filterMode){
            const sortedNotes = currentFolder.notes.toSorted((a, b) => a.title.localeCompare(b.title))
            setCurrentNotes(sortedNotes)
        } else {
            const sortedNotes = currentFolder.notes.toSorted((a, b) => b.title.localeCompare(a.title))
            setCurrentNotes(sortedNotes)
        }
        setFilterMode(!filterMode)

    }

    return(
        <>
        <section className="Page-body-filters">
            <div className="Page-body-filter" tabIndex={0} onClick={orderName}>Aa {(!filterMode) ? 'asc' : 'desc'}
                <LuArrowDownUp className="icon arrow-icon" size={17} />
            </div>
            <div className="Page-body-filter disabled" tabIndex={0}>Date
                <LuArrowDownUp className="icon arrow-icon" size={17} />
            </div>
        </section>
    <section className="Page-body-content">
        <div className="Page-body-content-note-snapshots">
            <NotesSnapshots setRoute={setRoute} currentNotes={currentNotes} setCurrentNote={setCurrentNote}
                            setCurrentIcon={setCurrentIcon}></NotesSnapshots>
        </div>


    </section>
        </>
    )

}

export default NoteMenu;