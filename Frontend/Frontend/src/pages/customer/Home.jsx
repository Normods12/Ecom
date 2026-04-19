import { useState, useEffect } from "react";
import ProductGrid from "../../components/customer/ProductGrid";
import CategoryFilter from "../../components/customer/CategoryFilter";
import BrandFilter from "../../components/customer/BrandFilter";
import api from "../../api/axios";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes, brandsRes] = await Promise.all([
          api.get("/products"),
          api.get("/categories"),
          api.get("/brands")
        ]);
        
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
        setBrands(brandsRes.data);
      } catch (err) {
        console.error("Error fetching:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchCategory = !selectedCategory || product.categoryId === selectedCategory;
    const matchBrand = !selectedBrand || product.brandId === selectedBrand;
    return matchCategory && matchBrand;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome to E-Commerce</h1>
        <p className="text-gray-500">Products: {products.length}</p>
        {error && <p className="text-red-500">Error: {error}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="space-y-6">
          <CategoryFilter categories={categories} selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
          <BrandFilter brands={brands} selectedBrand={selectedBrand} onSelect={setSelectedBrand} />
        </div>
        <div className="md:col-span-3">
          <ProductGrid products={filteredProducts} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default Home;