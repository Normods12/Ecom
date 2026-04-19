import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const getToken = () => localStorage.getItem("token");

const AdminProductForm = ({ isEdit = false, onSuccess }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stockQuantity: "",
    imageUrl: "",
    categoryId: "",
    brandId: ""
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${getToken()}` };
        const [catRes, brandRes] = await Promise.all([
          fetch("http://localhost:8080/api/v1/categories", { headers }).then(r => r.json()),
          fetch("http://localhost:8080/api/v1/brands", { headers }).then(r => r.json())
        ]);
        setCategories(catRes || []);
        setBrands(brandRes || []);

        if (isEdit && id) {
          const productRes = await fetch(`http://localhost:8080/api/v1/products/${id}`, { headers });
          const product = await productRes.json();
          setFormData({
            name: product.name || "",
            description: product.description || "",
            price: product.price || "",
            stockQuantity: product.stockQuantity || "",
            imageUrl: product.imageUrl || "",
            categoryId: product.category?.id || "",
            brandId: product.brand?.id || ""
          });
        }
      } catch (err) {
        console.error("Error:", err);
      }
    };
    fetchData();
  }, [isEdit, id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      stockQuantity: parseInt(formData.stockQuantity),
      imageUrl: formData.imageUrl,
      category: { id: parseInt(formData.categoryId) },
      brand: { id: parseInt(formData.brandId) }
    };

    try {
      const headers = { 
        Authorization: `Bearer ${getToken()}`,
        "Content-Type": "application/json"
      };
      const url = isEdit 
        ? `http://localhost:8080/api/v1/admin/products/${id}`
        : "http://localhost:8080/api/v1/admin/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, { method, headers, body: JSON.stringify(payload) });

      if (res.ok) {
        toast.success(isEdit ? "Product updated!" : "Product created!");
        if (onSuccess) onSuccess();
        else navigate("/admin/products");
      } else {
        toast.error("Failed to save product");
      }
    } catch (err) {
      toast.error("Error saving product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} required step="0.01"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea name="description" value={formData.description} onChange={handleChange} rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
          <input type="number" name="stockQuantity" value={formData.stockQuantity} onChange={handleChange} required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select name="categoryId" value={formData.categoryId} onChange={handleChange} required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
            <option value="">Select</option>
            {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
          <select name="brandId" value={formData.brandId} onChange={handleChange} required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
            <option value="">Select</option>
            {brands.map(brand => <option key={brand.id} value={brand.id}>{brand.name}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
        <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
      </div>

      <div className="flex gap-4">
        <button type="submit" disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
          {loading ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
        </button>
        <button type="button" onClick={() => navigate("/admin/products")}
          className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200">Cancel</button>
      </div>
    </form>
  );
};

export default AdminProductForm;