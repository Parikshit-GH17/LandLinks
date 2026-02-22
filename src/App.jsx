import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Agents from "./pages/Agents";
import ContactUs from "./pages/ContactUs";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import AddListing from "./pages/AddListing";
import EditListing from "./pages/EditListing";
import LandDetail from "./pages/LandDetail";
import MyInterests from "./pages/MyInterests";
import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <Router>
          <Header />
          <main className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/lands/:id" element={<LandDetail />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/add-listing"
                element={
                  <ProtectedRoute allowedRoles={['seller', 'admin']}>
                    <AddListing />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/edit-listing/:id"
                element={
                  <ProtectedRoute allowedRoles={['seller', 'admin']}>
                    <EditListing />
                  </ProtectedRoute>
                }
              />
              {/* <Route
                path="/my-interests"
                element={
                  <ProtectedRoute allowedRoles={['buyer']}>
                    <MyInterests />
                  </ProtectedRoute>
                }
              /> */}
            </Routes>
          </main>
          <Footer />
        </Router>
      </div>
    </AuthProvider>
  );
}

export default App;
