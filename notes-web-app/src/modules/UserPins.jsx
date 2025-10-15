import '../styles/UserPins.css'
import { PiNoteFill } from "react-icons/pi";

function UserPins({setRoute, pinnedNotes, setCurrentNote, setCurrentIcon}) {

    const router = (note) => {
        setRoute({route:'note'});
        setCurrentNote(note)
        setCurrentIcon((note.pinned) ? 'pinned' : 'unpinned')
    }

    const pins = pinnedNotes.map((note) =>  (
        <span key={note.id} className="User-pins-pinned-note" tabIndex={0} onClick={()=>router(note)}>
            <PiNoteFill className="icon note-icon" size={18}></PiNoteFill>
            {note.title}
        </span>
        )
    )


    return(
        <>
        {pins}
        </>
    )
}

export default UserPins

