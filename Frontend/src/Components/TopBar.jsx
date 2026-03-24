import { CiLogout } from 'react-icons/ci';
import { Link } from 'react-router-dom';

import '../assets/styles/top-bar.css'
const TopBar = ()=>{
    return(
        <div className="top-bar">
                <div className="title">
                    <p className="name">BudgetWhiz</p>
                    {/* <button className='menu' >menu</button> */}
                </div>
                <Link to='/' className="services">
                    <CiLogout />
                    <p>logout</p>
                </Link>
            </div>
    )
}

export default TopBar;