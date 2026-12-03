import { Routes, Route, Link } from "react-router-dom";
import AddEmp from "./AddEmp";
import EmpList from "./EmpList";
import EmpUpdate from "./EmpUpdate";
import "./App.css";

function MyApp() {
    return (
        <div className="app-shell">

            <header className="app-header">
                <div>
                    <span className="eyebrow">EMPLOYEE PORTAL</span>
                    <h1>Employee Management System</h1>
                    <p>Manage your workforce, records and salaries.</p>
                </div>

                <div className="status">
                    <span className="status-dot"></span>
                    System Online
                </div>
            </header>

            <nav className="main-nav">
                <Link to="/">Employee List</Link>
                <Link to="/add">Add Employee</Link>
                <Link to="/update">Update Salaries</Link>
            </nav>

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<EmpList />} />
                    <Route path="/add" element={<AddEmp />} />
                    <Route path="/update" element={<EmpUpdate />} />
                </Routes>
            </main>

            <footer className="app-footer">
                Employee Management System · CN5006
            </footer>

        </div>
    );
}

export default MyApp;