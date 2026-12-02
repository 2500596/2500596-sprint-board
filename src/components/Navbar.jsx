
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Sprint Board</h2>

      <div>
        <Link to="/">Board</Link>
        <Link to="/new">Add Task</Link>
      </div>
    </nav>
  );
}

export default Navbar;
