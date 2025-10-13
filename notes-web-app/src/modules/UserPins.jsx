import '../styles/UserPins.css'
import { PiNoteFill } from "react-icons/pi";

function UserPins({setRoute}) {

    const router = () => {
        setRoute('note');
    }


    return(

        <span className="User-pins-pinned-note" tabIndex={0} onClick={router}>
            <PiNoteFill className="icon note-icon" size={18}></PiNoteFill>
            My Pinned Note</span>

    )
}

export default UserPins

