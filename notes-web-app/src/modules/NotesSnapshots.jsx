import NoteSnapshot from "./NoteSnapshot.jsx";
import {useEffect} from "react";


function NotesSnapshots({currentNotes, setRoute, setCurrentNote, setCurrentIcon, setDirectoryPath, directoryPath}) {

    const notes = (
        currentNotes.map( (note) => (
                <NoteSnapshot key={note.id} setRoute={setRoute} note={note} setCurrentNote={setCurrentNote}
                              setCurrentIcon={setCurrentIcon} setDirectoryPath={setDirectoryPath}
                              directoryPath={directoryPath}></NoteSnapshot>
            )
        )
    );

    return (
        <>
            {notes}
        </>
    )



}

export default NotesSnapshots;