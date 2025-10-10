import '../styles/NavBar.css'
import MainSection from './MainSection.jsx'
import { PiBookOpenText } from "react-icons/pi";
import { FaCircle } from "react-icons/fa";
import Footer from './Footer.jsx'
import { FaPlus } from "react-icons/fa6";

function NavBar () {


    return (
    <div className="NavBar">
        <header className="NavBar-header">
            <FaCircle className="circle-icon-1 icon" size={15}/>
            <FaCircle className="circle-icon-2 icon" size={15}/>
            <FaCircle className="circle-icon-3 icon" size={15}/>
            <PiBookOpenText className="icon" size={20}/></header>
        <section className="NavBar-main-section">
            <MainSection></MainSection>
        </section>
        <section className="NavBar-pined-section">
            <text className="NavBar-pined-section-title">Pined Notes</text>
        </section>
        <section className="NavBar-folders-section">
            <text className="NavBar-folders-section-title">My Folders
                <span className="gap-filler">hi</span>
                <FaPlus className="icon plus-icon"/></text>
        </section>
        <span className="gap-filler">hi</span>
        <footer className="NavBar-footer">
            <Footer/>
        </footer>
    </div>
    );

}

export default NavBar;