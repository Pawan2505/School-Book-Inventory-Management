import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/dashboard/Dashboard";
import CreateBookSet from "../pages/bookSet/CreateBookSet";
import BookSetList from "../pages/bookSet/BookSetList";
import EditBookSet from "../pages/bookSet/EditBookSet";
import ViewBookSet from "../pages/bookSet/ViewBookSet";
import BookList from "../pages/books/BookList";
import AcademicYearList from "../pages/academicYear/AcademicYearList";
const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/book-sets" element={<BookSetList />} />
    <Route path="/book-sets/create" element={<CreateBookSet />} />
    <Route path="/book-sets/edit/:id" element={<EditBookSet />} />
    <Route path="/book-sets/view/:id" element={<ViewBookSet />} />
    <Route path="/books" element={<BookList />} />
    <Route path="/academic-years" element={<AcademicYearList />} />
  </Routes>
);

export default AppRoutes;
