import {BsPinAngle, BsPinAngleFill} from "react-icons/bs";
import {MdOutlineMoreHoriz} from "react-icons/md";
import {IoPersonCircle} from "react-icons/io5";
import {useState} from "react";
import '../styles/Header.css'


function Header ({route}) {
    const [currentIcon, setCurrentIcon] = useState('unpinned');

    const toggleIcon = () => {
        setCurrentIcon(prevIcon => (prevIcon === 'unpinned' ? 'pinned' : 'unpinned'));
    };

    const showIcon = () => {
        if( route === 'note') {
            return (
                <>
                {currentIcon === 'unpinned' ? (
                    <BsPinAngle className="icon pin-icon clickable-icon" size={17} title={"Pin Note"} onClick={toggleIcon} />
                ) : (
                    <BsPinAngleFill className="icon pin-icon clickable-icon" size={17} title={"Unpin Note"} onClick={toggleIcon} />
                )}
                </>
            )
        }
    }


    return (
        <header className="Header">
            <section className="Header-title-section">Ruta/de/navegacion</section>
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