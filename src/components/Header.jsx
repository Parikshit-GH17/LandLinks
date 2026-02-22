// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { FaBars, FaTimes } from "react-icons/fa";
// import "./Header.css";

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <header className="bg-green-900 text-white shadow-md">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         {/* Logo / Site Name */}
//         <Link to="/" className="text-2xl font-bold tracking-wide">
//           LandLink
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex space-x-8 items-center">
//           <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
//           <Link to="/about" className="hover:text-yellow-400 transition">About Us</Link>
//           <Link to="/agents" className="hover:text-yellow-400 transition">Agents</Link>
//           <Link to="/contact" className="hover:text-yellow-400 transition">Contact Us</Link>

//           <div className="flex gap-3">
//             <Link
//               to="/login"
//               className="px-4 py-2 border border-yellow-400 rounded hover:bg-yellow-400 hover:text-green-900 transition"
//             >
//               Login
//             </Link>
//             <Link
//               to="/signup"
//               className="px-4 py-2 bg-yellow-400 text-green-900 font-semibold rounded hover:bg-yellow-500 transition"
//             >
//               Sign Up
//             </Link>
//           </div>
//         </nav>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-2xl"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? <FaTimes /> : <FaBars />}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {menuOpen && (
//         <div className="md:hidden bg-green-800 flex flex-col space-y-4 py-4 px-6 text-center">
//           <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-yellow-400">Home</Link>
//           <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-yellow-400">About Us</Link>
//           <Link to="/agents" onClick={() => setMenuOpen(false)} className="hover:text-yellow-400">Agents</Link>
//           <Link to="/contact" onClick={() => setMenuOpen(false)} className="hover:text-yellow-400">Contact Us</Link>
//           <Link to="/login" onClick={() => setMenuOpen(false)} className="hover:text-yellow-400">Login</Link>
//           <Link to="/signup" onClick={() => setMenuOpen(false)} className="hover:text-yellow-400">Sign Up</Link>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setDropdownOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo / Title */}
        <div className="logo">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h2>LandLink</h2>
            <p className="tagline">Digital Land Record Management</p>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="nav">
          <Link
            to="/"
            className={location.pathname === "/" ? "nav-link active" : "nav-link"}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={location.pathname === "/about" ? "nav-link active" : "nav-link"}
          >
            About Us
          </Link>
          <Link
            to="/agents"
            className={location.pathname === "/agents" ? "nav-link active" : "nav-link"}
          >
            Agents
          </Link>
          <Link
            to="/contact"
            className={location.pathname === "/contact" ? "nav-link active" : "nav-link"}
          >
            Contact Us
          </Link>
          
          {isAuthenticated ? (
            <div className="user-menu">
              <button
                className="user-button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                {user?.name} ({user?.role})
              </button>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <Link
                    to="/dashboard"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  {user?.role === 'seller' && (
                    <Link
                      to="/add-listing"
                      className="dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Add Listing
                    </Link>
                  )}
                  {user?.role === 'buyer' && (
                    <Link
                      to="/my-interests"
                      className="dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      My Interests
                    </Link>
                  )}
                  <button className="dropdown-item logout" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className={location.pathname === "/login" ? "nav-link active" : "nav-link"}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className={location.pathname === "/signup" ? "nav-link active" : "nav-link"}
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
