import AdminSidebar from "./AdminSidebar";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const AdminLayout = ({ children }) => {
  const { logout, user } = useContext(AuthContext);

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 ml-64">
        <header className="bg-white shadow-sm border-b border-gray-200 h-16 flex items-center justify-between px-6">
          <h2 className="text-lg font-semibold text-gray-900">Admin Dashboard</h2>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">{user?.email}</span>
            <Link
              to="/home"
              onClick={logout}
              className="text-sm text-gray-500 hover:text-blue-600"
            >
              Logout
            </Link>
          </div>
        </header>
        <main className="p-6 bg-gray-50 min-h-[calc(100vh-4rem)]">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
