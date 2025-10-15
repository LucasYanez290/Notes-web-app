import '../styles/NoteOverview.css'
import { FaPencilAlt } from "react-icons/fa";
import {useEffect} from "react";

function NoteOverview({setRoute, currentNote, setDirectoryPath}) {

    useEffect(() => {
        setDirectoryPath(
            [
                currentNote.parentFolderName
                , '/', currentNote.title

            ]
        )
    }, [currentNote]);

    const editNote = () => {
        setRoute({route:'note-creation'});
    }

    return (
        <section className="Note-overview-body">
            <div className="Note-overview-holder">
                <section>tags</section>
                <span className="Note-overview-title">
                    {currentNote.title}
                </span>
                <span className="Note-overview-dates">Created {
                    Math.floor(Math.abs(new Date() - currentNote.dateCreated ) / (1000 * 60 * 60 * 24))
                }&nbsp;
                    days ago &nbsp;&nbsp;&bull;&nbsp;&nbsp; Last modified {
                        Math.abs(new Date() - currentNote.lastModified )/1000
                }&nbsp;
                    seconds ago</span>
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