import React, { useState } from 'react';
import { User } from '../../types';
import Sidebar from '../layout/Sidebar';
import Header from '../layout/Header';
import PlaceOrderForm from './PlaceOrderForm';
import CustomerOrders from './CustomerOrders';

interface CustomerPortalProps {
  user: User;
  onLogout: () => void;
}

type ActiveTab = 'orders' | 'place-order';

const CustomerPortal: React.FC<CustomerPortalProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('orders');

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return <CustomerOrders customerId={user.id} />;
      case 'place-order':
        return <PlaceOrderForm customerId={user.id} customerName={user.name} customerEmail={user.email} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        userRole="customer" 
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

export default CustomerPortal;