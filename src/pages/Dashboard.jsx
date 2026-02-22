import React from 'react';
import { useAuth } from '../context/AuthContext';
import AdminDashboard from './AdminDashboard';
import SellerDashboard from './SellerDashboard';
import BuyerDashboard from './BuyerDashboard';

const Dashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        {/* <div>Loading...</div> */}
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (user.role === 'admin') {
    return <AdminDashboard />;
  } else if (user.role === 'seller') {
    return <SellerDashboard />;
  } else {
    return <BuyerDashboard />;
  }
};

export default Dashboard;
