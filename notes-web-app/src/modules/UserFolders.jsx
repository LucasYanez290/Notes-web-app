import '../styles/UserFolders.css'
import { FaFolder } from "react-icons/fa6";
import {useState} from "react";


function UserFolders({setRoute}) {

    const router = () => {
        setRoute('folder')
    }

    return (
        <span className="User-folder" tabIndex={0} onClick={router}>
            <FaFolder className="icon" size={15}></FaFolder>
            My Notes
        </span>

    )
}

export default UserFolders