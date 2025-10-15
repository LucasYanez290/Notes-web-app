import '../styles/NoteOverview.css'
import { FaPencilAlt } from "react-icons/fa";
import {useEffect} from "react";
import {folderIcon, noteIcon, backslash} from '../Utils/UsefulIcons.jsx'

function NoteOverview({setRoute, currentNote, setDirectoryPath}) {

    const timeSinceDate = ( date ) => {
        const elapsedTime =  Math.floor(Math.abs(new Date() - date ) /1000)

        switch (true) {
            case elapsedTime < 60 :
                return `${elapsedTime} seconds ago`

            case 60 <= elapsedTime && elapsedTime < 3600  :
                return `${Math.floor(elapsedTime/60)} minutes ago`

            case 3600 <= elapsedTime && elapsedTime < 86400 :
                return `${Math.floor(elapsedTime/(60*60))} hours ago`

            case 86400 <= elapsedTime :
                return `${Math.floor(elapsedTime/(60*60*24))} days ago`
        }
    }

    useEffect(() => {
        setDirectoryPath(
            [
                folderIcon,
                currentNote.parentFolderName,
                backslash,
                noteIcon,
                currentNote.title

            ]
        )
    }, [currentNote]);

    const editNote = () => {
        setRoute({route:'note-creation'});
    }

    return (
        <section className="Note-overview-body">
            <div className="Note-overview-holder">
                <section className="Note-overview-tags"></section>
                <span className="Note-overview-title">
                    {currentNote.title}
                </span>
                <span className="Note-overview-dates">Created {
                    timeSinceDate(currentNote.dateCreated)
                } &nbsp;&nbsp;&bull;&nbsp;&nbsp; Last modified {
                    timeSinceDate(currentNote.lastModified)
                }
                </span>
                <div className="Divider"></div>
                <section className="Note-overview-content">
                    {currentNote.content}
                </section>
            </div>
            <div className="Note-overview-fixed-button" onClick={editNote}>
                <FaPencilAlt className="pencil-icon" size={30} title="Edit Note" ></FaPencilAlt>
            </div>
        </section>
    )
}

export default NoteOverview;