import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-900 font-bold text-lg">E-Commerce</div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/home" className="text-gray-500 hover:text-blue-600">
              Home
            </Link>
            <Link to="/products" className="text-gray-500 hover:text-blue-600">
              Products
            </Link>
            <Link to="/cart" className="text-gray-500 hover:text-blue-600">
              Cart
            </Link>
          </div>
          <div className="text-gray-500 text-sm mt-4 md:mt-0">
            © 2026 E-Commerce. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
