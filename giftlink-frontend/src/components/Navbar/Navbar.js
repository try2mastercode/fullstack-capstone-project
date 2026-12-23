import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AuthContext';

export default function Navbar() {
    const { isLoggedIn, setIsLoggedIn, userName, setUserName } = useAppContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        sessionStorage.clear();
        setIsLoggedIn(false);
        setUserName('');
        navigate('/app');
    };

    return (
        <nav className="navbar navbar-expand navbar-light bg-light px-3">
            <Link className="navbar-brand" to="/app">GiftLink</Link>

            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav me-auto">
                    {/* home.html is a static page, so it needs a normal link */}
                    <li className="nav-item"><a className="nav-link" href="/home.html">Home</a></li>
                    <li className="nav-item"><NavLink className="nav-link" to="/app" end>Gifts</NavLink></li>
                    <li className="nav-item"><NavLink className="nav-link" to="/app/search">Search</NavLink></li>
                </ul>
                <ul className="navbar-nav align-items-center gap-2">
                    {isLoggedIn ? (
                        <>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/app/profile">Welcome, {userName}</NavLink>
                            </li>
                            <li className="nav-item">
                                <button type="button" className="nav-link logout-btn border-0" onClick={handleLogout}>Logout</button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className="nav-item"><Link className="nav-link login-btn" to="/app/login">Login</Link></li>
                            <li className="nav-item"><NavLink className="nav-link" to="/app/register">Register</NavLink></li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
}
