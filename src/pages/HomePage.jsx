import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const featuredLands = [
    {
      id: 1,
      title: "Green Valley Farmland",
      location: "Nashik, Maharashtra",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=60",
    },
    {
      id: 2,
      title: "Sunrise Estate",
      location: "Pune, Maharashtra",
      image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=60",
    },
    {
      id: 3,
      title: "Hillside Agricultural Land",
      location: "Lonavala, Maharashtra",
      image: "https://images.unsplash.com/photo-1473187983305-f615310e7daa?auto=format&fit=crop&w=1000&q=60",
    },
  ];

  return (
    <div>
      {/* Header */}
      <header className="bg-green-700 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-2xl font-bold">LandLink</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/about" className="hover:text-gray-300">About Us</Link>
          <Link to="/contact" className="hover:text-gray-300">Contact</Link>
          <Link to="/login" className="hover:text-gray-300">Login</Link>
          <Link to="/signup" className="hover:text-gray-300">Sign Up</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        className="bg-cover bg-center h-[400px] flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=60')",
        }}
      >
        <div className="bg-black bg-opacity-50 p-8 rounded-xl text-center">
          <h2 className="text-4xl font-bold mb-4">Find & Manage Your Land Digitally</h2>
          <p className="text-lg">Secure, Transparent, and Efficient Land Record Management</p>
        </div>
      </section>

      {/* Featured Lands */}
      <section className="py-12 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-8">🌾 Featured Lands</h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-1 gap-8 px-8">
          {featuredLands.map((land) => (
            <div
              key={land.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={land.image}
                alt={land.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{land.title}</h3>
                <p className="text-gray-600">{land.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-white text-center py-4 mt-8">
        <p>© 2025 LandLink. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
