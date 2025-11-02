import { Calendar, Video } from 'lucide-react';

const EventCalendar = () => {
  const events = [
    {
      title: 'Summer Collection Launch',
      time: '4:00 PM',
      date: 'Today',
      color: 'from-rose-400 to-pink-400',
    },
    {
      title: 'Designer Handbags Showcase',
      time: '6:30 PM',
      date: 'Today',
      color: 'from-purple-400 to-indigo-400',
    },
    {
      title: 'Exclusive Jewelry Preview',
      time: '2:00 PM',
      date: 'Tomorrow',
      color: 'from-amber-400 to-orange-400',
    },
    {
      title: 'Weekend Fashion Sale',
      time: '10:00 AM',
      date: 'Sat, Nov 4',
      color: 'from-emerald-400 to-teal-400',
    },
  ];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-pink-100 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Live Events</h3>
        <Calendar className="w-5 h-5 text-gray-400" />
      </div>

      <div className="space-y-4">
        {events.map((event, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-xl p-4 border border-pink-100 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg bg-gradient-to-br ${event.color} flex-shrink-0`}>
                <Video className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-2">
                  {event.title}
                </h4>
                <p className="text-xs text-gray-600">
                  {event.date} at {event.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-3 bg-gradient-to-r from-rose-400 to-purple-400 text-white rounded-xl font-medium hover:from-rose-500 hover:to-purple-500 transition-all shadow-lg shadow-rose-200">
        Schedule New Event
      </button>
    </div>
  );
};

export default EventCalendar;
