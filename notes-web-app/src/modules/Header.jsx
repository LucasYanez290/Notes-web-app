import {BsPinAngle, BsPinAngleFill} from "react-icons/bs";
import {MdOutlineMoreHoriz} from "react-icons/md";
import {IoPersonCircle} from "react-icons/io5";
import {useState} from "react";
import { HiMiniTrash } from "react-icons/hi2";
import '../styles/Header.css'


function Header ({route, setRoute, directoryPath}) {
    const [currentIcon, setCurrentIcon] = useState('unpinned');

    const toggleIcon = () => {
        setCurrentIcon(prevIcon => (prevIcon === 'unpinned' ? 'pinned' : 'unpinned'));
    };

    const router = () => {
        confirm("Are you sure, note will be deleted permanently");
        setRoute('folder');
    }

    const showIcon = () => {
        if( route === 'note') {
            return (
                <>
                {currentIcon === 'unpinned' ? (
                    <BsPinAngle className="icon pin-icon clickable-icon" size={17} title={"Pin Note"} onClick={toggleIcon} />
                ) : (
                    <BsPinAngleFill className="icon pin-icon clickable-icon" size={17} title={"Unpin Note"} onClick={toggleIcon} />
                )}
                    <HiMiniTrash className="icon clickable-icon trash-icon" size={20} title="Delete Note" onClick={router}></HiMiniTrash>
                </>
            )
        } else if( route === 'folder') {
            return (
                <HiMiniTrash className="icon clickable-icon trash-icon" size={20} title="Delete folder" onClick={router}></HiMiniTrash>
            )
        }
    }


    return (
        <header className="Header">
            <section className="Header-title-section">{directoryPath}</section>
            <span className="gap-filler"></span>
            <section className="Header-options-section">
                {showIcon()}
                <MdOutlineMoreHoriz className="icon more-icon clickable-icon" size={20} />
                <IoPersonCircle className="icon clickable-icon" size={27} />
            </section>
        </header>
    )


}

export default Header;