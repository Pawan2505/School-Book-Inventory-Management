import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBooks, updateBook } from "../../services/bookService";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    book_name: "",
    subject: "",
    publisher: "",
  });

  useEffect(() => {
    getBooks().then(res => {
      const book = res.data.data.find(b => b._id === id);
      if (book) setForm(book);
    });
  }, [id]);

  const handleUpdate = async () => {
    await updateBook(id, form);
    alert("Book updated");
    navigate("/books");
  };

  return (
    <div className="container mt-4">
      <h4>Edit Book</h4>

      <input
        className="form-control mb-2"
        value={form.book_name}
        onChange={e => setForm({ ...form, book_name: e.target.value })}
      />

      <input
        className="form-control mb-2"
        value={form.subject}
        onChange={e => setForm({ ...form, subject: e.target.value })}
      />

      <input
        className="form-control mb-3"
        value={form.publisher}
        onChange={e => setForm({ ...form, publisher: e.target.value })}
      />

      <button className="btn btn-success" onClick={handleUpdate}>
        Update Book
      </button>
    </div>
  );
};

export default EditBook;
