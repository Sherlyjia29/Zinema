import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "../css/Navbar.css";

function NavBar(){
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    }
    
    return <nav className="navbar">
        <div className="navbar-brand">
            <Link to="/">Zinema</Link>
        </div>
        <div className="navbar-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/favorites" className="nav-link">Favorites</Link> 

            {user ? (
                <>
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </>
            ):(
                <Link to="/login" className="nav-link">Login</Link>
            )} 
        </div>
    </nav>
}

export default NavBar