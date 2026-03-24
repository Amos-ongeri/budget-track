import { Link } from 'react-router-dom';
import '../assets/styles/login.css'

const LogIn = ()=>{
    return(
        <div className="login">
            <div id='login-form'>
                <input type="text" name="username" className="input" placeholder='username...'/>
                <input type="email" name="email" className="input" placeholder='email...'/>
                <input type="password" name="password" className="input" placeholder='password...'/>
                <div className="options">
                    <Link to='/registration' id='register' className='option'>register</Link>
                    <Link to='/reset-password' id='reset' className='option'>forgot password?</Link>
                </div>
                <button 
                id="submit">login</button>
            </div>
        </div>
    )
}

export default LogIn;