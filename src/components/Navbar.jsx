import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <nav>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>

      {user && user.role === "Admin" && (
        <Link to="/admin-panel">Admin Panel</Link>
      )}

      {user && user.role === "User" && (
        <Link to="/user-panel">User Panel</Link>
      )}

      {user && <button onClick={logout}>Logout</button>}
    </nav>
  );
}

export default Navbar;