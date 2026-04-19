import { useState } from "react";

const CouponInput = ({ onApply, loading }) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    if (!code.trim()) {
      setError("Please enter a coupon code");
      return;
    }
    
    onApply(code.trim())
      .then(() => {
        setSuccess("Coupon applied successfully!");
        setCode("");
      })
      .catch((err) => {
        setError(err.message || "Invalid coupon code");
      });
  };

  return (
    <div className="border-t border-gray-200 pt-4">
      <h3 className="text-sm font-medium text-gray-900 mb-3">Apply Coupon</h3>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="Enter coupon code"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Applying..." : "Apply"}
        </button>
      </form>
      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
      {success && <p className="text-green-500 text-xs mt-2">{success}</p>}
    </div>
  );
};

export default CouponInput;