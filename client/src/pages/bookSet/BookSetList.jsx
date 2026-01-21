import { useEffect, useState } from "react";
import { getBookSets } from "../../services/bookSetService";

const BookSetList = () => {
  const [sets, setSets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookSets = async () => {
      try {
        const res = await getBookSets({});
        setSets(res.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load book sets");
      } finally {
        setLoading(false);
      }
    };

    fetchBookSets();
  }, []);

  // LOADING STATE
  if (loading) {
    return (
      <div className="container mt-4">
        <h5>Loading book sets...</h5>
      </div>
    );
  }

  // ERROR STATE
  if (error) {
    return (
      <div className="container mt-4 alert alert-danger">
        {error}
      </div>
    );
  }

  // EMPTY STATE
  if (sets.length === 0) {
    return (
      <div className="container mt-4 alert alert-info">
        No book sets found
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h4>Book Sets</h4>

      <div className="row">
        {sets.map(set => (
          <div className="col-md-4" key={set._id}>
            <div className="card mb-3 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{set.set_name}</h5>

                <p className="text-muted mb-1">
                  <strong>Board:</strong> {set.board_id?.name || "N/A"}
                </p>

                <p className="text-muted mb-1">
                  <strong>Medium:</strong> {set.medium_id?.name || "N/A"}
                </p>

                <p className="text-muted mb-0">
                  <strong>Class:</strong> {set.class_id?.class_name || "N/A"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookSetList;
