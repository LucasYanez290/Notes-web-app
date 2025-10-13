import UserFolder from "./UserFolder.jsx";
import {useState} from "react";


function UserFolders ({setRoute, userFolders, setDirectoryPath, setCurrentFolder}) {


    const folders = userFolders.map( (folder) => (
            <UserFolder key={folder.id} setRoute={setRoute} folder={folder}
                        setDirectoryPath={setDirectoryPath} setCurrentFolder={setCurrentFolder}></UserFolder>
        )
    );

    return(
        <>
            {folders}
        </>
    )


}


export default UserFolders