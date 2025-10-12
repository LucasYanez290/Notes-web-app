import '../styles/NoteSnapshot.css'

function NoteSnapshot({setRoute}) {

    const router = () => {
        setRoute('note');
    }

    return(
        <div className="Note-snapshot-body" onClick={router}>
            <span className="Note-snapshot-title">
            Proin eu arcu sit amet magna sodales lobortis quis ac metus. Mauris finibus dignissim quam ac tris
            </span>
            <span className="Note-snapshot-content">
            Proin eu arcu sit amet magna sodales lobortis quis ac metus. Mauris finibus dignissim quam ac tristique. Morbi eget maximus massa, at gravida lorem. Maecenas aliquam dolor ligula, vel consequat velit aliquam ac. Aliquam gravida odio ac diam aliquam pellentesque. Class aptent taciti sociosqu ad litora torqu
            </span>
            <span className="gap-filler"></span>
            <span className="Note-snapshot-footer">
                Mar 15, 2025
            </span>
        </div>
    )
}

export default NoteSnapshot