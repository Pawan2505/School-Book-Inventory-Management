import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBookSets, deleteBookSet } from "../../services/bookSetService";

const BookSetList = () => {
  const [sets, setSets] = useState([]);

  const loadData = () => {
    getBookSets({}).then(res => setSets(res.data.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this Book Set?")) return;
    await deleteBookSet(id);
    loadData();
  };

  return (
    <div className="container mt-4">
      <h4>Book Sets</h4>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Set Name</th>
            <th>Board</th>
            <th>Medium</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {sets.map(set => (
            <tr key={set._id}>
              <td>{set.set_name}</td>
              <td>{set.board_id?.name}</td>
              <td>{set.medium_id?.name}</td>
              <td>
                <Link
                  className="btn btn-sm btn-primary me-2"
                  to={`/book-sets/edit/${set._id}`}
                >
                  Edit
                </Link>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(set._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookSetList;
