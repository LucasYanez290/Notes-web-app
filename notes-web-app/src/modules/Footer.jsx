import { FaCog } from "react-icons/fa";
import '../styles/Footer.css'

function Footer() {
    return (
        <div className="Footer-item disabled" tabIndex={0}>
            <FaCog className="icon cog-icon" size={15}/>Settings
        </div>
    )

}

export default Footer
