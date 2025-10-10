import { FiPlusCircle } from "react-icons/fi";
import { BsDatabaseFillUp } from "react-icons/bs";
import { VscFolderActive } from "react-icons/vsc";
import '../styles/MainSection.css'

function MainSection() {
    return (
        <>
            <div className="Main-section-item">
                <FiPlusCircle className="icon" size={20}/><span>New Note</span>
            </div>
            <span className="gap-filler">hi</span>
            <div className="Main-section-item" tabIndex={0}>
                <VscFolderActive className="icon-storage icon" size={20}/>Active Notes
            </div>
            <div className="Main-section-item" tabIndex={0}>
                <BsDatabaseFillUp className="icon-storage icon" size={20}/>Archived Notes
            </div>

        </>

    )

}

export default MainSection;