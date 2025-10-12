import '../styles/NoteMenu.css'
import {LuArrowDownUp} from "react-icons/lu";
import NoteSnapshot from './NoteSnapshot.jsx'

function NoteMenu({setRoute}) {
    return(
        <>
        <section className="Page-body-filters">
            <div className="Page-body-filter" tabIndex={0}>Name
                <LuArrowDownUp className="icon arrow-icon" size={17} />
            </div>
            <div className="Page-body-filter" tabIndex={0}>Date
                <LuArrowDownUp className="icon arrow-icon" size={17} />
            </div>
        </section>
    <section className="Page-body-content">
        <div className="Page-body-content-note-snapshots">
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
            <NoteSnapshot setRoute={setRoute}></NoteSnapshot>
        </div>


    </section>
        </>
    )

}

export default NoteMenu;