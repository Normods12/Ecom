import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const getToken = () => localStorage.getItem("token");

const AdminBrands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editBrand, setEditBrand] = useState(null);
  const [name, setName] = useState("");
  const [deleteModal, setDeleteModal] = useState(null);

  useEffect(() => { fetchBrands(); }, []);

  const fetchBrands = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/v1/brands", {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      const data = await res.json();
      setBrands(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error("Failed to load brands");
    } finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const headers = { Authorization: `Bearer ${getToken()}`, "Content-Type": "application/json" };
      const method = editBrand ? "PUT" : "POST";
      const url = editBrand 
        ? `http://localhost:8080/api/v1/admin/brands/${editBrand}`
        : "http://localhost:8080/api/v1/admin/brands";

      await fetch(url, { method, headers, body: JSON.stringify({ name }) });
      toast.success(editBrand ? "Brand updated!" : "Brand created!");
      setShowForm(false); setEditBrand(null); setName("");
      fetchBrands();
    } catch (err) { toast.error("Failed to save brand"); }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/v1/admin/brands/${id}`, { 
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      toast.success("Brand deleted!"); setDeleteModal(null); fetchBrands();
    } catch (err) { toast.error("Failed to delete brand"); }
  };

  const handleEdit = (brand) => { setEditBrand(brand.id); setName(brand.name); setShowForm(true); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Brands</h1>
        <button onClick={() => { setShowForm(true); setEditBrand(null); setName(""); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">+ Add Brand</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">{editBrand ? "Edit Brand" : "New Brand"}</h2>
          <div className="flex gap-4">
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Brand name" required
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              {editBrand ? "Update" : "Create"}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditBrand(null); setName(""); }}
              className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200">Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="animate-pulse space-y-4">{[1,2,3].map(i => <div key={i} className="h-12 bg-gray-200 rounded-lg" />)}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {brands.map(brand => (
            <div key={brand.id} className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between">
              <span className="font-medium text-gray-900">{brand.name}</span>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(brand)} className="text-blue-600 hover:text-blue-700">Edit</button>
                <button onClick={() => setDeleteModal(brand.id)} className="text-red-600 hover:text-red-700">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {deleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold">Confirm Delete</h3>
            <p className="text-gray-500 mt-2">Are you sure?</p>
            <div className="flex gap-4 mt-4">
              <button onClick={() => handleDelete(deleteModal)} className="bg-red-600 text-white px-4 py-2 rounded-lg">Delete</button>
              <button onClick={() => setDeleteModal(null)} className="bg-gray-100 px-4 py-2 rounded-lg">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBrands;