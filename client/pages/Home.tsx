import { Bell, Grid3X3, Book, Send, ChevronDown, Hand } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock data for friends' activity
const friendsActivity = [
  {
    id: 1,
    name: 'Sofia Martinez',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    translationType: 'English to ISL',
    date: '24th Feb 2023',
    avatarBg: 'bg-emerald-400'
  },
  {
    id: 2,
    name: 'Ethan Johnson', 
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    translationType: 'ISL to Spanish',
    date: '23rd Feb 2023',
    avatarBg: 'bg-blue-400'
  },
  {
    id: 3,
    name: 'Maya Chen',
    avatar: 'https://randomuser.me/api/portraits/women/3.jpg', 
    translationType: 'ISL to Arabic',
    date: '19th Feb 2023',
    avatarBg: 'bg-gray-200'
  }
];



function QuickActionButton({ icon: Icon, label, onClick }: { icon: any, label: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center space-y-2 group touch-target min-w-[80px]"
    >
      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-black rounded-full flex items-center justify-center group-hover:scale-105 group-active:scale-95 transition-transform">
        <Icon size={20} className="sm:w-6 sm:h-6 text-white" />
      </div>
      <span className="text-xs font-bold text-activity-grey whitespace-nowrap">{label}</span>
    </button>
  );
}

function FriendActivityItem({ friend }: { friend: typeof friendsActivity[0] }) {
  return (
    <div className="friend-activity-item touch-target">
      <div className="flex items-center space-x-3 sm:space-x-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden bg-gray-800">
          <img 
            src={friend.avatar} 
            alt={friend.name}
            className="w-full h-full object-cover rounded-full"
            onError={(e) => {
              // Fallback to colored circle if image fails to load
              const target = e.target as HTMLImageElement;
              const parent = target.parentElement;
              if (parent) {
                parent.className = `w-12 h-12 sm:w-14 sm:h-14 ${friend.avatarBg} rounded-full flex items-center justify-center flex-shrink-0`;
                parent.innerHTML = '<div class="w-8 h-8 sm:w-10 sm:h-10 bg-gray-600 rounded-full"></div>';
              }
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-white text-sm truncate">{friend.name}</h4>
          <p className="text-activity-grey text-xs truncate">{friend.translationType}</p>
        </div>
      </div>
      <div className="text-timestamp-grey text-xs text-right flex-shrink-0 ml-2">
        <span className="hidden sm:inline">{friend.date}</span>
        <span className="sm:hidden">{friend.date.split(' ')[0]}</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen-dynamic bg-background text-foreground">
      {/* Header */}
      <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm mb-1">Welcome 👋</p>
            <h1 className="text-white text-xl sm:text-2xl font-bold truncate">Alex Rivera</h1>
          </div>
          <div className="flex items-center space-x-3 sm:space-x-4 flex-shrink-0 ml-4">
            <Link to="/notifications" className="relative touch-target">
              <Bell size={20} className="sm:w-6 sm:h-6 text-white" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-notification-badge rounded-full"></div>
            </Link>
            <Link to="/profile" className="w-10 h-10 sm:w-12 sm:h-12 bg-profile-blue rounded-full flex items-center justify-center touch-target overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face"
                alt="Alex Rivera"
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  // Fallback to icon if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>';
                  }
                }}
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Translation Card */}
      <div className="px-4 sm:px-6 md:px-8 mb-6 sm:mb-8">
        <div className="translation-card p-6 sm:p-8 h-44 sm:h-52 relative">
          {/* Gradient overlays to match design */}
          <div className="absolute inset-0 bg-gradient-blue rounded-lg"></div>
          <div className="absolute inset-0 opacity-30">
            <div className="w-full h-full bg-gradient-translate rounded-lg transform rotate-12 scale-110"></div>
          </div>
          
          <div className="relative z-10 flex flex-col justify-between h-full">
            <div>
              <h2 className="text-white text-3xl sm:text-4xl font-bold leading-tight mb-2">
                Translate<br />ISL
              </h2>
            </div>
            
            <div className="flex items-end justify-end">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-full flex items-center justify-center">
                <Hand size={24} className="sm:w-8 sm:h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toggle Mode Indicator */}
      <div className="px-4 sm:px-6 md:px-8 mb-6 sm:mb-8 flex justify-center">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 sm:px-6 md:px-8 mb-8 sm:mb-12">
        <div className="flex items-center justify-around max-w-sm mx-auto">
          <QuickActionButton 
            icon={Grid3X3} 
            label="Translate"
            onClick={() => {}}
          />
          <QuickActionButton 
            icon={Book} 
            label="Learn"
            onClick={() => {}}
          />
          <QuickActionButton 
            icon={Send} 
            label="Share"
            onClick={() => {}}
          />
        </div>
      </div>

      {/* Friends' Activity */}
      <div className="px-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h3 className="text-white text-lg font-bold">Friends' Activity</h3>
          <Link to="/friends-activity" className="text-accent text-sm font-bold touch-target">
            See all
          </Link>
        </div>
        
        <div className="space-y-0">
          {friendsActivity.map((friend) => (
            <FriendActivityItem key={friend.id} friend={friend} />
          ))}
        </div>
      </div>
    </div>
  );
}
