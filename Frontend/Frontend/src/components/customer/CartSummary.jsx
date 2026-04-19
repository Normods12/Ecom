import { Link } from "react-router-dom";

const CartSummary = ({ subtotal, discount = 0, total, onCheckout, onClearCart, loading }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
      
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>${subtotal?.toFixed(2) || "0.00"}</span>
        </div>
        
        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
        )}
        
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between text-base font-semibold text-gray-900">
            <span>Total</span>
            <span>${total?.toFixed(2) || "0.00"}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <button
          onClick={onCheckout}
          disabled={loading || subtotal === 0}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Processing..." : "Proceed to Checkout"}
        </button>
        
        {onClearCart && (
          <button
            onClick={onClearCart}
            disabled={loading}
            className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-200 disabled:opacity-50"
          >
            Clear Cart
          </button>
        )}
        
        <Link
          to="/products"
          className="block text-center text-blue-600 text-sm hover:underline"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default CartSummary;