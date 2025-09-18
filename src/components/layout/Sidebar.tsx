import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  FileText, 
  PlusCircle,
  BarChart3,
  Printer
} from 'lucide-react';
import { UserRole } from '../../types';

interface SidebarProps {
  userRole: UserRole;
  activeTab: string;
  onTabChange: (tab: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ userRole, activeTab, onTabChange }) => {
  const getMenuItems = () => {
    switch (userRole) {
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'orders', label: 'Orders', icon: Package },
          { id: 'users', label: 'User Management', icon: Users },
          { id: 'reports', label: 'Reports', icon: FileText },
        ];
      case 'team':
        return [
          { id: 'orders', label: 'Orders', icon: Package },
          { id: 'reports', label: 'Monthly Report', icon: BarChart3 },
        ];
      case 'customer':
        return [
          { id: 'orders', label: 'My Orders', icon: Package },
          { id: 'place-order', label: 'Place Order', icon: PlusCircle },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="bg-white shadow-lg w-64 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Printer className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Precise Printer</h1>
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              {userRole} Panel
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-6">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;