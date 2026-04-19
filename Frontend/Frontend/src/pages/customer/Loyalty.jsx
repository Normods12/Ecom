import { useState, useEffect } from "react";
import api from "../../api/axios";

const Loyalty = () => {
  const [points, setPoints] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPoints = async () => {
      try {
        const res = await api.get("/loyalty/points");
        setPoints(res.data.points || res.data || 0);
      } catch (err) {
        console.error("Error fetching points:", err);
        setError("Unable to load loyalty points");
      } finally {
        setLoading(false);
      }
    };
    fetchPoints();
  }, []);

  const discountValue = points * 0.01;
  const pointsForNextReward = 100 - (points % 100);
  const nextRewardValue = 1;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Loyalty Points</h1>

      {loading ? (
        <div className="animate-pulse">
          <div className="h-48 bg-gray-200 rounded-lg mb-6" />
        </div>
      ) : (
        <>
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Your Points Balance</p>
              <p className="text-5xl font-bold text-blue-600">{points}</p>
              <p className="text-gray-500 mt-2">
                Worth ${discountValue.toFixed(2)} in discounts
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <p className="text-sm text-gray-700">Earn Points</p>
                <p className="text-xs text-gray-500">Earn 1 point for every $1 spent</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">2</span>
                </div>
                <p className="text-sm text-gray-700">Save Points</p>
                <p className="text-xs text-gray-500">Points accumulate automatically</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <p className="text-sm text-gray-700">Redeem</p>
                <p className="text-xs text-gray-500">100 points = $1 off</p>
              </div>
            </div>
          </div>

          {points < 100 && (
            <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-800 text-center">
                Earn <span className="font-bold">{pointsForNextReward}</span> more points to get <span className="font-bold">${nextRewardValue}</span> discount!
              </p>
            </div>
          )}

          {error && (
            <div className="mt-4 text-red-500 text-center">
              {error}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Loyalty;