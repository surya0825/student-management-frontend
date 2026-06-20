import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "../styles/StudentForm.css";

function StudentForm({ isEdit = false }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: "",
        age: ""
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        if (isEdit && id) {
            fetchStudent();
        }
    }, [id, isEdit]);

    const fetchStudent = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/students/${id}`);
            setFormData(response.data);
        } catch (error) {
            console.error("Error fetching student:", error);
        } finally {
            setLoading(false);
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.course.trim()) {
            newErrors.course = "Course is required";
        }

        if (!formData.age) {
            newErrors.age = "Age is required";
        } else if (formData.age < 1 || formData.age > 150) {
            newErrors.age = "Please enter a valid age";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ""
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);

            if (isEdit) {
                await api.put(`/students/${id}`, formData);
                setSuccessMessage("Student updated successfully!");
            } else {
                await api.post("/students", formData);
                setSuccessMessage("Student added successfully!");
            }

            setTimeout(() => {
                navigate("/students");
            }, 1500);
        } catch (error) {
            console.error("Error:", error);
            setErrors({ submit: "Failed to save student. Please try again." });
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEdit) {
        return (
            <div className="form-container py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="form-container py-5">
            <div className="form-card">
                <h1 className="form-title mb-4">
                    {isEdit ? "Edit Student" : "Add New Student"}
                </h1>

                {successMessage && (
                    <div className="alert alert-success alert-dismissible fade show" role="alert">
                        {successMessage}
                        <button
                            type="button"
                            className="btn-close"
                            onClick={() => setSuccessMessage("")}
                        ></button>
                    </div>
                )}

                {errors.submit && (
                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                        {errors.submit}
                        <button
                            type="button"
                            className="btn-close"
                            onClick={() => setErrors(prev => ({ ...prev, submit: "" }))}
                        ></button>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">
                            Full Name <span className="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            className={`form-control ${errors.name ? "is-invalid" : ""}`}
                            id="name"
                            name="name"
                            placeholder="Enter student's full name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        {errors.name && (
                            <div className="invalid-feedback d-block">
                                {errors.name}
                            </div>
                        )}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            Email Address <span className="text-danger">*</span>
                        </label>
                        <input
                            type="email"
                            className={`form-control ${errors.email ? "is-invalid" : ""}`}
                            id="email"
                            name="email"
                            placeholder="Enter email address"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        {errors.email && (
                            <div className="invalid-feedback d-block">
                                {errors.email}
                            </div>
                        )}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="course" className="form-label">
                            Course <span className="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            className={`form-control ${errors.course ? "is-invalid" : ""}`}
                            id="course"
                            name="course"
                            placeholder="Enter course name"
                            value={formData.course}
                            onChange={handleChange}
                        />
                        {errors.course && (
                            <div className="invalid-feedback d-block">
                                {errors.course}
                            </div>
                        )}
                    </div>

                    <div className="mb-4">
                        <label htmlFor="age" className="form-label">
                            Age <span className="text-danger">*</span>
                        </label>
                        <input
                            type="number"
                            className={`form-control ${errors.age ? "is-invalid" : ""}`}
                            id="age"
                            name="age"
                            placeholder="Enter age"
                            min="1"
                            max="150"
                            value={formData.age}
                            onChange={handleChange}
                        />
                        {errors.age && (
                            <div className="invalid-feedback d-block">
                                {errors.age}
                            </div>
                        )}
                    </div>

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span
                                        className="spinner-border spinner-border-sm me-2"
                                        role="status"
                                        aria-hidden="true"
                                    ></span>
                                    {isEdit ? "Updating..." : "Adding..."}
                                </>
                            ) : (
                                isEdit ? "Update Student" : "Add Student"
                            )}
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary btn-lg"
                            onClick={() => navigate(-1)}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default StudentForm;
