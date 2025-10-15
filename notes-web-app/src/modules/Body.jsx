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
                        <h3>welcome this is your notes web app!</h3>

                        <h5>
                            To create a Note please first create a folder by clicking the plus icon under My Folders.
                        </h5>

                        <h5>
                            Select the folder where your note will be created then click on New Note.
                        </h5>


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