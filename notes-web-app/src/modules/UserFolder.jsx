import '../styles/UserFolder.css'
import { FaFolder } from "react-icons/fa6";
import {folderIcon} from '../Utils/UsefulIcons.jsx'


function UserFolder({setRoute,folder,setDirectoryPath, setCurrentFolder}) {

    const router = () => {
        setRoute({route:'folder'});
        setDirectoryPath([folderIcon,folder.name]);
        setCurrentFolder(folder);
    }

    return (
        <span className="User-folder" tabIndex={0} onClick={router}>
            <FaFolder className="icon" size={15}></FaFolder>
            {folder.name}
        </span>

    )
}

export default UserFolder