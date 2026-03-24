import { Link } from "react-router-dom";
import '../assets/styles/navigation.css'
import { MdDashboard } from "react-icons/md";
import { GrTransaction } from "react-icons/gr";
import { IoSettingsOutline } from "react-icons/io5";

const Navigation = ()=>{
    return(
        <div className="nav">
            <div id="nav-links">
            <Link to='/' className="link">
                <span id="nav-link">
                    <MdDashboard />
                    dashboard    
                </span>
            </Link>
            <Link to='/transactions' className="link">
                <span id="nav-link">
                    <GrTransaction />
                    Budgets
                </span>
            </Link>
            </div>
            <div id="settings">
                <Link to='/settings' className="link">
                <span id="nav-link">
                    <IoSettingsOutline />
                    settings
                </span>
            </Link>
            </div>
        </div>
    )
}

export default Navigation;