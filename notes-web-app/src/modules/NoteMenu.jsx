import '../styles/NoteMenu.css'
import {LuArrowDownUp} from "react-icons/lu";
import NoteSnapshot from './NoteSnapshot.jsx'
import NotesSnapshots from "./NotesSnapshots.jsx";
import {useEffect, useState} from "react";

function NoteMenu({setRoute, currentFolder, setCurrentNote, setCurrentIcon, directoryPath}) {
    const [currentNotes, setCurrentNotes] = useState([])
    const [nameFilterMode, setNameFilterMode] = useState(true)
    const [dateFilterMode, setDateFilterMode] = useState(true)

    useEffect(() => {
        setCurrentNotes(currentFolder.notes)
        setNameFilterMode(true)
        setDateFilterMode(true)
    }, [directoryPath]);

    const orderByName = () => {
        if(nameFilterMode){
            const sortedNotes = currentFolder.notes.toSorted((a, b) => a.title.localeCompare(b.title))
            setCurrentNotes(sortedNotes)
        } else {
            const sortedNotes = currentFolder.notes.toSorted((a, b) => b.title.localeCompare(a.title))
            setCurrentNotes(sortedNotes)
        }
        setNameFilterMode(!nameFilterMode)
    }

    const orderByDate = () => {
        if(dateFilterMode) {
            const sortedNotes = currentFolder.notes.toSorted(function (a, b) {
                return new Date(b.dateCreated) - new Date(a.dateCreated);
            })
            setCurrentNotes(sortedNotes)
        } else {
            const sortedNotes = currentFolder.notes.toSorted(function (a, b) {
                return new Date(a.dateCreated) - new Date(b.dateCreated);
            })
            setCurrentNotes(sortedNotes)
        }

        setDateFilterMode(!dateFilterMode)
    }




    return(
        <>
        <section className="Page-body-filters">
            <div className="Page-body-filter" tabIndex={0} onClick={orderByName}>Name
                <LuArrowDownUp className="icon arrow-icon" size={17} />
            </div>
            <div className="Page-body-filter" tabIndex={0} onClick={orderByDate}>Date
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