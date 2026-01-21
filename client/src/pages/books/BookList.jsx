import { useEffect, useState } from "react";
import { getBooks } from "../../services/bookService";

const BookList = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getBooks().then(res => setBooks(res.data.data));
  }, []);

  return (
    <div className="container">
      <h4>Books</h4>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Subject</th>
            <th>Publisher</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book._id}>
              <td>{book.book_name}</td>
              <td>{book.subject}</td>
              <td>{book.publisher}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookList;
