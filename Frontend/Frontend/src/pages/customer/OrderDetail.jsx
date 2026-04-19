import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import StatusBadge from "../../components/customer/StatusBadge";
import api from "../../api/axios";
import toast from "react-hot-toast";

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reordering, setReordering] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${id}`);
        setOrder(res.data);
      } catch (err) {
        console.error("Error fetching order:", err);
        toast.error("Failed to load order");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const handleReorder = async () => {
    setReordering(true);
    try {
      await api.post(`/orders/${id}/reorder`);
      toast.success("Items added to cart!");
      navigate("/cart");
    } catch (err) {
      if (err.response?.data?.skippedItems) {
        toast.warning(`${err.response.data.skippedItems} item(s) out of stock - skipped`);
        navigate("/cart");
      } else {
        toast.error("Failed to reorder");
      }
    } finally {
      setReordering(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 w-32 rounded" />
          <div className="h-64 bg-gray-200 rounded-lg" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <h2 className="text-xl font-semibold">Order not found</h2>
        <Link to="/orders" className="text-blue-600 hover:underline mt-4 inline-block">
          Back to Orders
        </Link>
      </div>
    );
  }

  const items = order.orderItems || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/orders" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to Orders
      </Link>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Order #{order.id}</h1>
          <p className="text-gray-500">{formatDate(order.orderDate)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="font-medium text-gray-900">Order Items</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {items.map((item, index) => (
            <div key={index} className="px-6 py-4 flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                {item.product?.imageUrl ? (
                  <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{item.product?.name || "Product"}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity} × ${item.priceAtPurchase?.toFixed(2)}</p>
              </div>
              <div className="text-right font-medium text-gray-900">
                ${((item.quantity || 0) * (item.priceAtPurchase || 0)).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xl font-bold text-gray-900">
          Total: ${order.total?.toFixed(2)}
        </div>
        <button
          onClick={handleReorder}
          disabled={reordering}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {reordering ? "Reordering..." : "Reorder"}
        </button>
      </div>
    </div>
  );
};

export default OrderDetail;