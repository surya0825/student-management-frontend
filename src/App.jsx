import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import StudentTable from "./components/StudentTable";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/students" element={<StudentTable />} />
                    <Route path="/add" element={<AddStudent />} />
                    <Route path="/edit/:id" element={<EditStudent />} />
                </Routes>
            </main>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
