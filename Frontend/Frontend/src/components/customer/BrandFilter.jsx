const BrandFilter = ({ brands, selectedBrand, onSelect }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="font-medium text-gray-900 mb-3">Brands</h3>
      <div className="space-y-2">
        <button
          onClick={() => onSelect(null)}
          className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
            selectedBrand === null
              ? "bg-blue-50 text-blue-600 font-medium"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          All Brands
        </button>
        {brands?.map((brand) => (
          <button
            key={brand.id}
            onClick={() => onSelect(brand.id)}
            className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              selectedBrand === brand.id
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {brand.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BrandFilter;