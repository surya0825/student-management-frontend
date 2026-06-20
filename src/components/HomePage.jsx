import { Link } from "react-router-dom";
import { FaUserPlus, FaUsers } from "react-icons/fa";
import "../styles/HomePage.css";

function HomePage() {
    return (
        <div className="homepage">
            <div className="hero-section">
                <div className="container py-5">
                    <div className="text-center mb-5">
                        <h1 className="display-4 fw-bold mb-3">
                            Student Management System
                        </h1>
                        <p className="lead text-muted mb-0">
                            Manage student information efficiently with our modern, easy-to-use platform
                        </p>
                    </div>

                    <div className="row justify-content-center g-4">
                        {/* Add Student Card */}
                        <div className="col-md-6 col-lg-4">
                            <div className="action-card">
                                <div className="card-icon">
                                    <FaUserPlus size={48} />
                                </div>
                                <h3 className="card-title">Add Student</h3>
                                <p className="card-description">
                                    Register a new student into the system
                                </p>
                                <Link to="/add" className="btn btn-primary btn-lg mt-3">
                                    Get Started
                                </Link>
                            </div>
                        </div>

                        {/* Show Students Card */}
                        <div className="col-md-6 col-lg-4">
                            <div className="action-card">
                                <div className="card-icon">
                                    <FaUsers size={48} />
                                </div>
                                <h3 className="card-title">Show Students</h3>
                                <p className="card-description">
                                    View, search, edit and manage students
                                </p>
                                <Link to="/students" className="btn btn-success btn-lg mt-3">
                                    Manage Students
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
