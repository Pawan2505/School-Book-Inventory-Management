import { useState } from "react";
import { createBook } from "../../services/bookService";

const CreateBook = () => {
  const [form, setForm] = useState({
    book_name: "",
    subject: "",
    publisher: ""
  });

  const handleSubmit = async () => {
    try {
      if (!form.book_name || !form.subject || !form.publisher) {
        alert("Please fill all fields");
        return;
      }

      await createBook(form);
      alert("Book created successfully");

      setForm({
        book_name: "",
        subject: "",
        publisher: ""
      });
    } catch (error) {
      console.error(error);
      alert("Failed to create book");
    }
  };

  return (
    <div className="container mt-4">
      <h4>Create Book</h4>

      <input
        className="form-control mb-2"
        placeholder="Book Name"
        value={form.book_name}
        onChange={e => setForm({ ...form, book_name: e.target.value })}
      />

      <input
        className="form-control mb-2"
        placeholder="Subject"
        value={form.subject}
        onChange={e => setForm({ ...form, subject: e.target.value })}
      />

      <input
        className="form-control mb-3"
        placeholder="Publisher"
        value={form.publisher}
        onChange={e => setForm({ ...form, publisher: e.target.value })}
      />

      <button className="btn btn-success" onClick={handleSubmit}>
        Save Book
      </button>
    </div>
  );
};

export default CreateBook;
