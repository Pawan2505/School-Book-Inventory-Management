import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBookSetById } from "../../services/bookSetService";

const ViewBookSet = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getBookSetById(id).then(res => setData(res.data.data));
  }, [id]);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="container">
      <h4>{data.bookSet.set_name}</h4>
      <p>
        Board: {data.bookSet.board_id.name} <br />
        Medium: {data.bookSet.medium_id.name} <br />
        Class: {data.bookSet.class_id.class_name}
      </p>

      <h5>Books</h5>
      <ul className="list-group">
        {data.books.map(item => (
          <li key={item._id} className="list-group-item">
            {item.book_id.book_name} — Qty: {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ViewBookSet;
