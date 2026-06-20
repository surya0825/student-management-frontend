import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function Dashboard() {

    const [students, setStudents] = useState([]);

    useEffect(() => {

        const fetchData = async () => {

            try {

                const response = await api.get("/students");

                setStudents(response.data);

            } catch (error) {

                console.error(error);

            }

        };

        fetchData();

    }, []);

    const deleteStudent = async (id) => {

        try {

            await api.delete(`/students/${id}`);

            setStudents(
                students.filter(
                    student => student.id !== id
                )
            );

        } catch (error) {

            console.error(error);

        }

    };

    return (
        <>
            <h1>Student List</h1>

            <Link to="/add">
                <button>Add Student</button>
            </Link>

            <br />
            <br />

            <table border="1">

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Age</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {students.map((student) => (

                        <tr key={student.id}>

                            <td>{student.id}</td>

                            <td>{student.name}</td>

                            <td>{student.email}</td>

                            <td>{student.course}</td>

                            <td>{student.age}</td>

                            <td>

                                <Link
                                    to={`/edit/${student.id}`}
                                >
                                    <button>
                                        Edit
                                    </button>
                                </Link>

                                {" "}

                                <button
                                    onClick={() =>
                                        deleteStudent(student.id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>
        </>
    );
}

export default Dashboard;