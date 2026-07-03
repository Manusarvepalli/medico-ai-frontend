import { NavLink, useNavigate } from "react-router-dom";
import {
    FaHome,
    FaUpload,
    FaHistory,
    FaBell,
    FaUserCircle,
    FaSignOutAlt,
    FaHeartbeat
} from "react-icons/fa";

import "../styles/Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <nav className="navbar">

            <div className="logo">
                <FaHeartbeat />
                <span>Medico AI</span>
            </div>

            <div className="nav-links">

                <NavLink to="/dashboard">
                    <FaHome />
                    Dashboard
                </NavLink>

                <NavLink to="/upload">
                    <FaUpload />
                    Upload
                </NavLink>

                <NavLink to="/history">
                    <FaHistory />
                    History
                </NavLink>

                <NavLink to="/alerts">
                    <FaBell />
                    Alerts
                </NavLink>

                <NavLink to="/profile">
                    <FaUserCircle />
                    Profile
                </NavLink>

            </div>

            <button className="logout-nav" onClick={logout}>
                <FaSignOutAlt />
                Logout
            </button>

        </nav>
    );

}

export default Navbar;