import { useEffect, useState } from "react";
import {
  getAcademicYears,
  updateAcademicYear,
  deleteAcademicYear
} from "../../services/masterService";

const AcademicYearList = () => {
  const [years, setYears] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const loadData = async () => {
    const res = await getAcademicYears();
    setYears(res.data.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this Academic Year?")) return;
    await deleteAcademicYear(id);
    loadData();
  };

  const handleUpdate = async (id) => {
    try {
      if (!editValue.trim()) {
        alert("Academic Year is required");
        return;
      }

      await updateAcademicYear(id, { year_range: editValue });

      alert("Academic Year updated successfully");

      setEditId(null);
      setEditValue("");
      loadData();
    } catch (err) {
      alert("Update failed");
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h4>Academic Years</h4>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Academic Year</th>
            <th width="220">Action</th>
          </tr>
        </thead>

        <tbody>
          {years.map(y => (
            <tr key={y._id}>
              <td>
                {editId === y._id ? (
                  <input
                    className="form-control"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                ) : (
                  y.year_range
                )}
              </td>

              <td>
                {editId === y._id ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-success btn-sm me-2"
                      onClick={() => handleUpdate(y._id)}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => {
                        setEditId(y._id);
                        setEditValue(y.year_range);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(y._id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AcademicYearList;
