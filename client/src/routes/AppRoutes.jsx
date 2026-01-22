import { Routes, Route } from "react-router-dom";

// DASHBOARD
import Dashboard from "../pages/dashboard/Dashboard";

// BOOK SETS
import BookSetList from "../pages/bookSet/BookSetList";
import CreateBookSet from "../pages/bookSet/CreateBookSet";
import EditBookSet from "../pages/bookSet/EditBookSet";
import ViewBookSet from "../pages/bookSet/ViewBookSet";

// BOOKS
import BookList from "../pages/books/BookList";
import CreateBook from "../pages/books/CreateBook";

// ACADEMIC YEARS
import AcademicYearList from "../pages/academicYear/AcademicYearList";
import CreateAcademicYear from "../pages/academicYear/CreateAcademicYear";

const AppRoutes = () => (
  <Routes>
    {/* Dashboard */}
    <Route path="/" element={<Dashboard />} />

    {/* Book Sets CRUD */}
    <Route path="/book-sets" element={<BookSetList />} />
    <Route path="/book-sets/create" element={<CreateBookSet />} />
    <Route path="/book-sets/edit/:id" element={<EditBookSet />} />
    <Route path="/book-sets/view/:id" element={<ViewBookSet />} />

    {/* Books CRUD */}
    <Route path="/books" element={<BookList />} />
    <Route path="/books/create" element={<CreateBook />} />

    {/* Academic Years CRUD */}
    <Route path="/academic-years" element={<AcademicYearList />} />
    <Route path="/academic-years/create" element={<CreateAcademicYear />} />
  </Routes>
);

export default AppRoutes;
