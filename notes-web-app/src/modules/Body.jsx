import '../styles/Body.css'
import NoteMenu from './NoteMenu.jsx'
import NoteOverview from './NoteOverview.jsx'
import NoteCreation from "./NoteCreation.jsx";

function Body ({route, setRoute, currentFolder, currentNote, setCurrentNote, setCurrentIcon, setDirectoryPath, directoryPath, userFolders}) {

    const userNotes = {
        notes: userFolders.flatMap((folder) => {
           return folder.notes
        })
    }

    const updateRoute = () => {
        switch (route.route){
            case 'note' :
              return  (<NoteOverview setRoute={setRoute} currentNote={currentNote} setDirectoryPath={setDirectoryPath}></NoteOverview>)

            case 'folder' :
                return (<NoteMenu setRoute={setRoute} currentFolder={currentFolder} setCurrentNote={setCurrentNote}
                                  setCurrentIcon={setCurrentIcon} directoryPath={directoryPath}></NoteMenu>)

            case 'note-creation' :
                return (<NoteCreation setRoute={setRoute} currentFolder={currentFolder} currenNote={currentNote}
                                      setDirectoryPath={setDirectoryPath}></NoteCreation>)

            case 'active-notes' :
                return (<NoteMenu setRoute={setRoute} currentFolder={userNotes} setCurrentNote={setCurrentNote}
                                  setCurrentIcon={setCurrentIcon}></NoteMenu>)

            case '' :
                return (
                    <span className={"Landing-page"}>
                        welcome this is your notes web app
                    </span>
                        )

            default :
                return (
                    <span>
                        404 not found
                    </span>
                )
        }
    }

    return (
        <div className="Page-body">
            {updateRoute()}
        </div>
    )
}

export default Body;