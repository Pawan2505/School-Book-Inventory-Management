import { useEffect, useState } from "react";
import {
  getBoards,
  getMediums,
  getClasses,
  getYears
} from "../../services/masterService";
import { getBooks } from "../../services/bookService";
import { createBookSet } from "../../services/bookSetService";

const CreateBookSet = () => {
  const [form, setForm] = useState({
    board_id: "",
    medium_id: "",
    class_id: "",
    year_id: "",
    set_name: "",
    books: []
  });

  const [boards, setBoards] = useState([]);
  const [mediums, setMediums] = useState([]);
  const [classes, setClasses] = useState([]);
  const [years, setYears] = useState([]);
  const [books, setBooks] = useState([]);

  // LOAD MASTER DATA
  useEffect(() => {
    getBoards().then(r => setBoards(r.data.data));
    getMediums().then(r => setMediums(r.data.data));
    getClasses().then(r => setClasses(r.data.data));
    getYears().then(r => setYears(r.data.data));
    getBooks().then(r => setBooks(r.data.data));
  }, []);

  // TOGGLE BOOK SELECTION
  const toggleBook = (book) => {
    const exists = form.books.find(b => b.book_id === book._id);

    setForm({
      ...form,
      books: exists
        ? form.books.filter(b => b.book_id !== book._id)
        : [...form.books, { book_id: book._id, quantity: 1 }]
    });
  };

  // SUBMIT HANDLER (IMPORTANT)
  const handleSubmit = async () => {
    try {
      // VALIDATION
      if (
        !form.board_id ||
        !form.medium_id ||
        !form.class_id ||
        !form.year_id ||
        !form.set_name ||
        form.books.length === 0
      ) {
        alert("Please fill all fields and select at least one book");
        return;
      }

      const res = await createBookSet(form);

      alert(res.data.message || "Book Set Created Successfully");

      // RESET FORM
      setForm({
        board_id: "",
        medium_id: "",
        class_id: "",
        year_id: "",
        set_name: "",
        books: []
      });

    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message || "Failed to create book set"
      );
    }
  };

  return (
    <div className="container mt-4">
      <h4>Create Book Set</h4>

      {/* BOARD & MEDIUM */}
      <div className="row mb-3">
        <div className="col">
          <select
            className="form-select"
            value={form.board_id}
            onChange={e => setForm({ ...form, board_id: e.target.value })}
          >
            <option value="">Select Board</option>
            {boards.map(b => (
              <option key={b._id} value={b._id}>{b.name}</option>
            ))}
          </select>
        </div>

        <div className="col">
          <select
            className="form-select"
            value={form.medium_id}
            onChange={e => setForm({ ...form, medium_id: e.target.value })}
          >
            <option value="">Select Medium</option>
            {mediums.map(m => (
              <option key={m._id} value={m._id}>{m.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* CLASS & YEAR */}
      <div className="row mb-3">
        <div className="col">
          <select
            className="form-select"
            value={form.class_id}
            onChange={e => setForm({ ...form, class_id: e.target.value })}
          >
            <option value="">Select Class</option>
            {classes.map(c => (
              <option key={c._id} value={c._id}>{c.class_name}</option>
            ))}
          </select>
        </div>

        <div className="col">
          <select
            className="form-select"
            value={form.year_id}
            onChange={e => setForm({ ...form, year_id: e.target.value })}
          >
            <option value="">Select Academic Year</option>
            {years.map(y => (
              <option key={y._id} value={y._id}>{y.year_range}</option>
            ))}
          </select>
        </div>
      </div>

      {/* SET NAME */}
      <input
        className="form-control mb-3"
        placeholder="Set Name"
        value={form.set_name}
        onChange={e => setForm({ ...form, set_name: e.target.value })}
      />

      {/* BOOK LIST */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Select</th>
            <th>Book</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book._id}>
              <td>
                <input
                  type="checkbox"
                  checked={form.books.some(b => b.book_id === book._id)}
                  onChange={() => toggleBook(book)}
                />
              </td>
              <td>{book.book_name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PREVIEW */}
      <div className="alert alert-info">
        Total Books Selected: {form.books.length}
      </div>

      {/* SAVE BUTTON */}
      <button className="btn btn-success" onClick={handleSubmit}>
        Save Book Set
      </button>
    </div>
  );
};

export default CreateBookSet;
