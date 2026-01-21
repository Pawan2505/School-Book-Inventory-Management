import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookSetById, updateBookSet } from "../../services/bookSetService";

const EditBookSet = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    getBookSetById(id).then(res => {
      setForm({
        ...res.data.data.bookSet,
        books: res.data.data.books.map(b => ({
          book_id: b.book_id._id,
          quantity: b.quantity
        }))
      });
    });
  }, [id]);

  if (!form) return <p>Loading...</p>;

  const handleSubmit = async () => {
    await updateBookSet(id, form);
    alert("Book Set Updated");
    navigate("/book-sets");
  };

  return (
    <div className="container">
      <h4>Edit Book Set</h4>

      <input
        className="form-control mb-3"
        value={form.set_name}
        onChange={e => setForm({ ...form, set_name: e.target.value })}
      />

      <button className="btn btn-primary" onClick={handleSubmit}>
        Update Book Set
      </button>
    </div>
  );
};

export default EditBookSet;
