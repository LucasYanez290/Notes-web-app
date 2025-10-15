import '../styles/NoteSnapshot.css'

function NoteSnapshot({setRoute, note, setCurrentNote, setCurrentIcon}) {

    const router = () => {
        setRoute({route:'note'});
        setCurrentNote(note)
        setCurrentIcon((note.pinned) ? 'pinned' : 'unpinned')
    }

    return(
        <div className="Note-snapshot-body" onClick={router}>
            <span className="Note-snapshot-title">
                {note.title}
            </span>
            <span className="Note-snapshot-content">
                {note.content}
            </span>
            <span className="gap-filler"></span>
            <span className="Note-snapshot-footer">
                {`${note.dateCreated.toDateString()}`}
            </span>
        </div>
    )
}

export default NoteSnapshot