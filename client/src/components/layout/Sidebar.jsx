import { Link } from "react-router-dom";

const Sidebar = () => (
  <div className="bg-light p-3 vh-100">
    <ul className="nav flex-column">
      <li className="nav-item">
        <Link className="nav-link" to="/">Dashboard</Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" to="/book-sets">Book Sets</Link>
      </li>
      <li className="nav-item">
        <Link className="nav-link" to="/book-sets/create">Create Book Set</Link>
      </li>
    </ul>
  </div>
);

export default Sidebar;
