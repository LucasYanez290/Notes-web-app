import { FiPlusCircle } from "react-icons/fi";
import { BsDatabaseFillUp } from "react-icons/bs";
import { VscFolderActive } from "react-icons/vsc";
import { RxCountdownTimer } from "react-icons/rx";
import '../styles/MainSection.css'

function MainSection({setRoute}) {

    const router = (option) => {
        switch (option){
            case 1:
                setRoute('note-creation');
                break;
            case 2:
                setRoute('folder');
                break;
            default:
                setRoute('');
                break;
        }

    }


    return (
        <>
            <div className="Main-section-item" onClick={()=>{router(1)}} tabIndex={0}>
                <FiPlusCircle className="icon" size={20}/><span>New Note</span>
            </div>
            <div className="Main-section-item" tabIndex={0}>
                <RxCountdownTimer className="icon" size={20}/>Recent
            </div>
            <span className="gap-filler"></span>
            <div className="Main-section-item" onClick={()=>router(2)} tabIndex={0} >
                <VscFolderActive className="icon-storage icon" size={20} />Active Notes
            </div>
            <div className="Main-section-item" onClick={()=>router(2)} tabIndex={0}>
                <BsDatabaseFillUp className="icon-storage icon" size={20} />Archived Notes
            </div>


        </>

    )

}

export default MainSection;