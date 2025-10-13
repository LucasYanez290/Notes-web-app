import NoteSnapshot from "./NoteSnapshot.jsx";


function NotesSnapshots({currentNotes, setRoute}) {

    const notes = (
        currentNotes.map( (note) => (
                <NoteSnapshot setRoute={setRoute} note={note}></NoteSnapshot>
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