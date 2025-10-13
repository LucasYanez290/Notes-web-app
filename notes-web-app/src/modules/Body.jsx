import '../styles/Body.css'
import NoteMenu from './NoteMenu.jsx'
import NoteOverview from './NoteOverview.jsx'
import NoteCreation from "./NoteCreation.jsx";

function Body ({route, setRoute, currentFolder}) {

    const updateRoute = () => {
        switch (route){
            case 'note' :
              return  (<NoteOverview setRoute={setRoute}></NoteOverview>)
            case 'folder' :
                return (<NoteMenu setRoute={setRoute} currentFolder={currentFolder}></NoteMenu>)
            case 'note-creation' :
                return (<NoteCreation setRoute={setRoute} currentFolder={currentFolder}></NoteCreation>)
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