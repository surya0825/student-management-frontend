import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import api from "../services/api";
import "../styles/StudentTable.css";

function StudentTable() {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const [deleteModal, setDeleteModal] = useState({
        show: false,
        studentId: null,
        studentName: ""
    });

    useEffect(() => {
        fetchStudents();
    }, []);

    useEffect(() => {
        filterStudents();
    }, [students, searchTerm]);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await api.get("/students");
            setStudents(response.data);
        } catch (error) {
            console.error("Error fetching students:", error);
        } finally {
            setLoading(false);
        }
    };

    const filterStudents = () => {
        const filtered = students.filter(student => {
            const searchLower = searchTerm.toLowerCase();
            return (
                student.name.toLowerCase().includes(searchLower) ||
                student.email.toLowerCase().includes(searchLower) ||
                student.course.toLowerCase().includes(searchLower)
            );
        });
        setFilteredStudents(filtered);
    };

    const handleDeleteClick = (id, name) => {
        setDeleteModal({
            show: true,
            studentId: id,
            studentName: name
        });
    };

    const confirmDelete = async () => {
        try {
            await api.delete(`/students/${deleteModal.studentId}`);
            setStudents(students.filter(s => s.id !== deleteModal.studentId));
            setDeleteModal({ show: false, studentId: null, studentName: "" });
        } catch (error) {
            console.error("Error deleting student:", error);
        }
    };

    if (loading) {
        return (
            <div className="students-container py-5">
                <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="students-container py-5">
            <div className="container-fluid">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h1 className="page-title">Students List</h1>
                    <div className="student-count-badge">
                        <span className="badge bg-primary">
                            Total Students: {students.length}
                        </span>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="search-container mb-4">
                    <div className="input-group">
                        <span className="input-group-text bg-white border-end-0">
                            <FaSearch className="text-muted" />
                        </span>
                        <input
                            type="text"
                            className="form-control border-start-0"
                            placeholder="Search by name, email, or course..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Empty State */}
                {filteredStudents.length === 0 ? (
                    <div className="empty-state">
                        <div className="alert alert-info text-center py-5">
                            <h4>No Students Found</h4>
                            <p className="mb-0">
                                {students.length === 0
                                    ? "No students in the system yet. Add one to get started!"
                                    : "No students match your search criteria."}
                            </p>
                        </div>
                    </div>
                ) : (
                    /* Table */
                    <div className="table-responsive">
                        <table className="table table-hover students-table">
                            <thead className="table-header">
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Course</th>
                                    <th>Age</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.map((student, index) => (
                                    <tr key={student.id} className={index % 2 === 0 ? "row-light" : "row-dark"}>
                                        <td className="fw-bold">{student.id}</td>
                                        <td>{student.name}</td>
                                        <td>{student.email}</td>
                                        <td>{student.course}</td>
                                        <td>{student.age}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <Link
                                                    to={`/edit/${student.id}`}
                                                    className="btn btn-sm btn-edit"
                                                    title="Edit student"
                                                >
                                                    <FaEdit /> Edit
                                                </Link>
                                                <button
                                                    className="btn btn-sm btn-delete"
                                                    onClick={() => handleDeleteClick(student.id, student.name)}
                                                    title="Delete student"
                                                >
                                                    <FaTrash /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            {deleteModal.show && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h4 className="mb-3">Confirm Delete</h4>
                        <p className="text-muted">
                            Are you sure you want to delete <strong>{deleteModal.studentName}</strong>? This action cannot be undone.
                        </p>
                        <div className="modal-actions">
                            <button
                                className="btn btn-danger"
                                onClick={confirmDelete}
                            >
                                Delete
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => setDeleteModal({ show: false, studentId: null, studentName: "" })}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default StudentTable;
