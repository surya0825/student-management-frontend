import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="footer bg-light border-top mt-5">
            <div className="container py-4">
                <div className="row">
                    <div className="col-md-6">
                        <h5 className="fw-bold">Student Management System</h5>
                        <p className="text-muted small">
                            A modern solution for managing student information and academic records.
                        </p>
                    </div>
                    <div className="col-md-6 text-md-end">
                        <p className="text-muted small mb-0">
                            © 2026 Student Management System. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
