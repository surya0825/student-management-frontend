import { Link, useLocation } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? "active" : "";
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
            <div className="container-fluid">
                <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
                    <FaGraduationCap size={28} className="text-primary" />
                    <span className="fw-bold">Student Management</span>
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link
                                to="/"
                                className={`nav-link ${isActive("/")}`}
                            >
                                Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                to="/add"
                                className={`nav-link ${isActive("/add")}`}
                            >
                                Add Student
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                to="/students"
                                className={`nav-link ${isActive("/students")}`}
                            >
                                Show Students
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
