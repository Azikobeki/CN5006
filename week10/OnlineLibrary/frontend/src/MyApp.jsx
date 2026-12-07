import { Link, Routes, Route } from "react-router-dom";

import AddBook from "./components/AddBook";
import BookUpdate from "./components/BookUpdate";
import DeleteBook from "./components/Delete_Book";
import DisplayBooks from "./components/DsplyBk_fncCompt";

function MyApp() {
  return (
    <div className="container mt-4">
      <h1>Online Library Management System</h1>

      <nav className="mb-4">
        <Link to="/" className="btn btn-primary me-2">
          View Books
        </Link>

        <Link to="/add" className="btn btn-success">
          Add Book
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<DisplayBooks />} />
        <Route path="/add" element={<AddBook />} />
        <Route path="/edit/:id" element={<BookUpdate />} />
        <Route path="/Delete/:id" element={<DeleteBook />} />
      </Routes>
    </div>
  );
}

export default MyApp;