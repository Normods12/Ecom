import { useLocation, Navigate } from "react-router-dom";
import { getToken } from "../../utils/tokenHelper";

const AdminRoute = ({ children }) => {
  const location = useLocation();
  const token = getToken();
  
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      return <Navigate to="/login" replace />;
    }
    const decoded = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
    const role = decoded.role || decoded.Role;
    
    if (role !== "ADMIN") {
      return <Navigate to="/home" replace />;
    }
    
    return children;
  } catch (e) {
    return <Navigate to="/login" replace />;
  }
};

export default AdminRoute;