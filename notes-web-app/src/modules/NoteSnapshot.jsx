import '../styles/NoteSnapshot.css'

function NoteSnapshot({setRoute, note}) {

    const router = () => {
        setRoute('note');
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
                Mar 15, 2025
            </span>
        </div>
    )
}

export default NoteSnapshot