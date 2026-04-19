import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const OrderCard = ({ order }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  const formatPrice = (price) => {
    const value = price ?? order?.totalAmount ?? 0;
    return `$${value.toFixed(2)}`;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm text-gray-500">Order #{order.id}</p>
          <p className="text-xs text-gray-400">{formatDate(order.createdAt || order.orderDate)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold text-gray-900">
          {formatPrice(order.total || order.totalAmount)}
        </div>
        <Link
          to={`/orders/${order.id}`}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default OrderCard;