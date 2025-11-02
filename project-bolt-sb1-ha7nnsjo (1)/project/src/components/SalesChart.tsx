import { useState } from 'react';

const SalesChart = () => {
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');

  const weeklyData = [
    { day: 'Mon', sales: 420 },
    { day: 'Tue', sales: 680 },
    { day: 'Wed', sales: 520 },
    { day: 'Thu', sales: 890 },
    { day: 'Fri', sales: 1240 },
    { day: 'Sat', sales: 1580 },
    { day: 'Sun', sales: 980 },
  ];

  const monthlyData = [
    { day: 'Week 1', sales: 3200 },
    { day: 'Week 2', sales: 4100 },
    { day: 'Week 3', sales: 3800 },
    { day: 'Week 4', sales: 5200 },
  ];

  const data = period === 'weekly' ? weeklyData : monthlyData;
  const maxSales = Math.max(...data.map(d => d.sales));

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-pink-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Sales Overview</h3>
        <div className="flex bg-rose-50 rounded-lg p-1">
          <button
            onClick={() => setPeriod('weekly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              period === 'weekly'
                ? 'bg-white text-rose-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setPeriod('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              period === 'monthly'
                ? 'bg-white text-rose-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      <div className="flex items-end justify-between h-64 gap-4">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div className="relative w-full h-full flex items-end">
              <div
                className="w-full bg-gradient-to-t from-rose-400 to-purple-400 rounded-t-lg transition-all duration-500 hover:from-rose-500 hover:to-purple-500 cursor-pointer group"
                style={{ height: `${(item.sales / maxSales) * 100}%` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  ${item.sales}
                </div>
              </div>
            </div>
            <span className="text-xs text-gray-600 mt-2 font-medium">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SalesChart;
