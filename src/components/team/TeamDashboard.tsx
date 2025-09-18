import React, { useState } from 'react';
import { User } from '../../types';
import Sidebar from '../layout/Sidebar';
import Header from '../layout/Header';
import TeamOrdersView from './TeamOrdersView';
import MonthlyReport from './MonthlyReport';

interface TeamDashboardProps {
  user: User;
  onLogout: () => void;
}

type ActiveTab = 'orders' | 'reports';

const TeamDashboard: React.FC<TeamDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('orders');

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return <TeamOrdersView />;
      case 'reports':
        return <MonthlyReport />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        userRole="team" 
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

export default TeamDashboard;