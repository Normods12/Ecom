import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductGrid from "../../components/customer/ProductGrid";
import CategoryFilter from "../../components/customer/CategoryFilter";
import BrandFilter from "../../components/customer/BrandFilter";
import SearchBar from "../../components/customer/SearchBar";
import { getProducts, getCategories, getBrands } from "../../services/ProductService";

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [productsData, categoriesData, brandsData] = await Promise.all([
          getProducts(),
          getCategories(),
          getBrands()
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
        setBrands(brandsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchSearch = !searchQuery || 
      product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = !selectedCategory || product.category?.id === selectedCategory;
    const matchBrand = !selectedBrand || product.brand?.id === selectedBrand;
    return matchSearch && matchCategory && matchBrand;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        <p className="text-gray-500 mt-2">Browse our complete collection</p>
      </div>

      <div className="mb-6">
        <div className="max-w-md">
          <SearchBar initialValue={searchQuery} />
        </div>
      </div>

      <button
        onClick={() => setShowFilters(!showFilters)}
        className="md:hidden mb-4 flex items-center gap-2 text-gray-700 hover:text-blue-600"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        {showFilters ? "Hide Filters" : "Show Filters"}
      </button>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {(showFilters || window.innerWidth >= 768) && (
          <div className={`space-y-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />
            <BrandFilter
              brands={brands}
              selectedBrand={selectedBrand}
              onSelect={setSelectedBrand}
            />
          </div>
        )}

        <div className="md:col-span-3">
          <div className="mb-4 text-sm text-gray-500">
            Showing {filteredProducts.length} products
          </div>
          <ProductGrid products={filteredProducts} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default Products;