import { Link } from 'react-router-dom';

const allActivities = [
  { id: 1, name: 'Sofia Martinez', type: 'English to ISL', date: '24th Feb 2023', avatarBg: 'bg-emerald-400', avatar: 'https://randomuser.me/api/portraits/women/1.jpg' },
  { id: 2, name: 'Ethan Johnson', type: 'ISL to Spanish', date: '23rd Feb 2023', avatarBg: 'bg-blue-400', avatar: 'https://randomuser.me/api/portraits/men/2.jpg' },
  { id: 3, name: 'Maya Chen', type: 'ISL to Arabic', date: '19th Feb 2023', avatarBg: 'bg-gray-200', avatar: 'https://randomuser.me/api/portraits/women/3.jpg' },
  { id: 4, name: 'Liam Thompson', type: 'ISL to English', date: '22nd Feb 2023', avatarBg: 'bg-purple-200', avatar: 'https://randomuser.me/api/portraits/men/4.jpg' },
  { id: 5, name: 'Zara Ahmed', type: 'ISL to Spanish', date: '21st Feb 2023', avatarBg: 'bg-yellow-200', avatar: 'https://randomuser.me/api/portraits/women/5.jpg' },
  { id: 6, name: 'Isabella Garcia', type: 'English to ISL', date: '21st Feb 2023', avatarBg: 'bg-pink-200', avatar: 'https://randomuser.me/api/portraits/women/6.jpg' },
  { id: 7, name: 'Noah Williams', type: 'ISL to Spanish', date: '20th Feb 2023', avatarBg: 'bg-red-200', avatar: 'https://randomuser.me/api/portraits/men/7.jpg' },
  { id: 8, name: 'Olivia Brown', type: 'ISL to English', date: '19th Feb 2023', avatarBg: 'bg-teal-200', avatar: 'https://randomuser.me/api/portraits/women/8.jpg' },
];

export default function FriendsActivity() {
  return (
    <div className="mobile-container">
      <div className="mobile-padding pt-4 sm:pt-6 pb-28 sm:pb-32">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h1 className="text-xl sm:text-2xl font-bold truncate">Friends' Activity</h1>
          <Link to="/" className="text-accent font-bold text-sm sm:text-base touch-target flex-shrink-0 ml-4">
            Collapse
          </Link>
        </div>

        <div className="divide-y divide-border/10">
          {allActivities.map((item) => (
            <div key={item.id} className="friend-activity-item border-none touch-target">
              <div className="flex items-center space-x-3 sm:space-x-4 min-w-0">
                <div className={`w-12 h-12 sm:w-14 sm:h-14 ${item.avatarBg} rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden`}>
                  <img 
                    src={item.avatar} 
                    alt={item.name}
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => {
                      // Fallback to colored circle if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = '<div class="w-8 h-8 sm:w-10 sm:h-10 bg-gray-600 rounded-full"></div>';
                      }
                    }}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-white text-sm truncate">{item.name}</p>
                  <p className="text-activity-grey text-xs truncate">{item.type}</p>
                </div>
              </div>
              <div className="text-timestamp-grey text-xs text-right flex-shrink-0 ml-2">
                <span className="hidden sm:inline">{item.date}</span>
                <span className="sm:hidden">{item.date.split(' ')[0]}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
