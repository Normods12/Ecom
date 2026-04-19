import { useState } from "react";
import { Link } from "react-router-dom";

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const [loading, setLoading] = useState(false);
  const product = item.product || item;
  const quantity = item.quantity || 1;
  const subtotal = product.price * quantity;
  const isOutOfStock = product.stockQuantity === 0;

  const handleQuantityChange = async (newQty) => {
    if (newQty < 1 || newQty > product.stockQuantity) return;
    setLoading(true);
    await onUpdateQuantity(product.id, newQty);
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200">
      <Link to={`/products/${product.id}`} className="flex-shrink-0">
        <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>
      </Link>

      <div className="flex-1 min-w-0">
        <Link to={`/products/${product.id}`} className="text-sm font-medium text-gray-900 hover:text-blue-600 truncate block">
          {product.name}
        </Link>
        {product.brand && (
          <p className="text-xs text-gray-500 mt-1">{product.brand.name}</p>
        )}
        <p className="text-sm font-medium text-gray-900 mt-1">
          ${product.price?.toFixed(2)}
        </p>
        {isOutOfStock && (
          <span className="text-xs text-red-500 font-medium">Out of Stock</span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={loading || quantity <= 1}
            className="px-2 py-1 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            -
          </button>
          <span className="px-2 py-1 text-sm text-gray-900 min-w-[2rem] text-center">
            {quantity}
          </span>
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={loading || quantity >= product.stockQuantity}
            className="px-2 py-1 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            +
          </button>
        </div>

        <div className="text-right min-w-[5rem]">
          <p className="text-sm font-medium text-gray-900">
            ${subtotal.toFixed(2)}
          </p>
        </div>

        <button
          onClick={() => onRemove(product.id)}
          disabled={loading}
          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CartItem;