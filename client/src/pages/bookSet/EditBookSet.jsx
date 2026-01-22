import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getBookSetById,
  updateBookSet
} from "../../services/bookSetService";

const EditBookSet = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");

  useEffect(() => {
    getBookSetById(id).then(res => {
      setName(res.data.bookSet.set_name);
    });
  }, [id]);

  const handleUpdate = async () => {
    await updateBookSet(id, { set_name: name });
    alert("Book Set updated");
    navigate("/book-sets");
  };

  return (
    <div className="container mt-4">
      <h4>Edit Book Set</h4>

      <input
        className="form-control mb-3"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <button className="btn btn-success" onClick={handleUpdate}>
        Update Book Set
      </button>
    </div>
  );
};

export default EditBookSet;
