import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/firebaseConfig";

const Navbar = () => {
  const { user, role } = useAuth();
  const [isOpen, setIsOpen] = useState(false); // Mobile menu handle karne ke liye

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="text-2xl font-black tracking-tighter">
            EVENT<span className="text-blue-200">EASE</span>
          </Link>

          {/* Desktop Menu (Laptop par dikhega) */}
          <div className="hidden md:flex items-center space-x-6 font-medium">
            <Link to="/" className="hover:text-blue-200 transition">Home</Link>
            {user ? (
              <>
                {role === "Organizer" && <Link to="/dashboard" className="hover:text-blue-200 transition">Manage Events</Link>}
                {role === "Attendee" && <Link to="/my-tickets" className="hover:text-blue-200 transition">My Tickets</Link>}
                <button 
                  onClick={() => auth.signOut()} 
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl text-sm transition shadow-md"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-200">Login</Link>
                <Link to="/register" className="bg-white text-blue-600 px-5 py-2 rounded-xl font-bold shadow-md hover:bg-gray-100 transition">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Button (Sirf mobile par dikhega) */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="outline-none p-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-blue-700 px-4 pt-2 pb-6 space-y-2 border-t border-blue-500 animate-fade-in-down">
          <Link to="/" onClick={() => setIsOpen(false)} className="block py-2 hover:text-blue-200">Home</Link>
          {user ? (
            <>
              {role === "Organizer" && <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block py-2">Manage Events</Link>}
              {role === "Attendee" && <Link to="/my-tickets" onClick={() => setIsOpen(false)} className="block py-2">My Tickets</Link>}
              <button 
                onClick={() => { auth.signOut(); setIsOpen(false); }} 
                className="w-full text-left bg-red-500 p-3 rounded-xl mt-2 font-bold"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex flex-col space-y-3 mt-4">
              <Link to="/login" onClick={() => setIsOpen(false)} className="block py-2">Login</Link>
              <Link to="/register" onClick={() => setIsOpen(false)} className="bg-white text-blue-600 p-3 rounded-xl font-bold text-center">
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
