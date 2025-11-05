
import { Link, useNavigate } from "react-router-dom";
// import Logo from '../assets/logo.png';
import Logo from '../assets/logo.png';

const Navbar = () => {

  const navigate = useNavigate();

  const handleBuyNow = () => {
    navigate("/checkout"); 
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4 md:px-6">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={Logo} alt="logo" className="w-12 h-12" />
          <span className="font-bold text-xl text-gray-800">Brain Station 23</span>
        </div>

        {/* Menu */}
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-green-600 transition">Home</Link>
          <Link to="/services" className="hover:text-green-600 transition">Services</Link>
          <Link to="/profile" className="hover:text-green-600 transition">My Profile</Link>


          
          <button 
            onClick={handleBuyNow} 
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md transition"
          >
            APPLY NOW
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;