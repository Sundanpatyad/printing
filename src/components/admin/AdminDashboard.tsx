import React, { useState } from 'react';
import { User } from '../../types';
import Sidebar from '../layout/Sidebar';
import Header from '../layout/Header';
import AnalyticsCards from './AnalyticsCards';
import OrdersOverview from './OrdersOverview';
import UserManagement from './UserManagement';
import Reports from './Reports';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

type ActiveTab = 'dashboard' | 'orders' | 'users' | 'reports';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user.name}</p>
            </div>
            <AnalyticsCards />
            <OrdersOverview />
          </div>
        );
      case 'orders':
        return <OrdersOverview isFullView />;
      case 'users':
        return <UserManagement />;
      case 'reports':
        return <Reports />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        userRole="admin" 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} onLogout={onLogout} />
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;