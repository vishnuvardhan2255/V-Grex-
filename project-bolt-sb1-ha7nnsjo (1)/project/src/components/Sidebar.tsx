import {
  LayoutDashboard,
  Upload,
  Video,
  ShoppingBag,
  BarChart3,
  MessageSquare,
  Settings
} from 'lucide-react';

type View = 'dashboard' | 'upload' | 'events' | 'orders' | 'analytics' | 'messages' | 'settings';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const Sidebar = ({ currentView, onViewChange }: SidebarProps) => {
  const menuItems = [
    { id: 'dashboard' as View, label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'upload' as View, label: 'Upload Products', icon: Upload },
    { id: 'events' as View, label: 'Live Events', icon: Video },
    { id: 'orders' as View, label: 'Orders & Payments', icon: ShoppingBag },
    { id: 'analytics' as View, label: 'Analytics & Reports', icon: BarChart3 },
    { id: 'messages' as View, label: 'Messages / Chat', icon: MessageSquare },
    { id: 'settings' as View, label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white/60 backdrop-blur-md border-r border-pink-100">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-rose-400 to-purple-400 text-white shadow-lg shadow-rose-200'
                  : 'text-gray-700 hover:bg-rose-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
