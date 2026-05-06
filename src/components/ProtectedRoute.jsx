import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (role && user.role !== role) {
    if (user.role === "Admin") {
      return <Navigate to="/admin-panel" />;
    } else {
      return <Navigate to="/user-panel" />;
    }
  }

  return children;
}

export default ProtectedRoute;