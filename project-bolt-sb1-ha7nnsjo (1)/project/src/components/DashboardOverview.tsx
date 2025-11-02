import { DollarSign, Users, Clock, TrendingUp, Calendar } from 'lucide-react';
import StatsCard from './StatsCard';
import SalesChart from './SalesChart';
import EventCalendar from './EventCalendar';

const DashboardOverview = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, Sarah!</h2>
        <p className="text-gray-600">Here's what's happening with your store today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Sales"
          value="$12,459"
          change="+18.2%"
          icon={DollarSign}
          gradient="from-rose-400 to-pink-400"
        />
        <StatsCard
          title="Total Clients"
          value="1,284"
          change="+12.5%"
          icon={Users}
          gradient="from-purple-400 to-indigo-400"
        />
        <StatsCard
          title="Next Event"
          value="2h 15m"
          change="Today 4:00 PM"
          icon={Clock}
          gradient="from-amber-400 to-orange-400"
        />
        <StatsCard
          title="Growth Rate"
          value="24.8%"
          change="This month"
          icon={TrendingUp}
          gradient="from-emerald-400 to-teal-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <div>
          <EventCalendar />
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
