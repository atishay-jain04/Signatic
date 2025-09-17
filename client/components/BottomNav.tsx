import { Home, Book, Hand, User, Scan } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Book, label: 'Learn', path: '/learn' },
    { icon: Hand, label: 'Hand Sign', path: '/signs' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const isScanActive = location.pathname === '/scan';

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      {/* Elevated scan button */}
      <div className="absolute left-1/2 transform -translate-x-1/2 -top-8 z-50">
        <Link
          to="/scan"
          className="block touch-target"
        >
          <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-xl border-4 transition-all ${
            isScanActive 
              ? 'bg-cyan-scan border-white/20' 
              : 'bg-black border-gray-700 hover:scale-105 active:scale-95'
          }`}>
            <Scan 
              size={24} 
              className={isScanActive ? 'text-black' : 'text-cyan-scan'} 
            />
          </div>
        </Link>
      </div>

      {/* Bottom navigation background */}
      <div className="bg-black/95 backdrop-blur-sm rounded-t-3xl">
        <div className="flex items-center justify-between px-6 py-4 pt-6">
          {/* Left side - Home and Learn */}
          <div className="flex items-center space-x-8">
            {navItems.slice(0, 2).map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex flex-col items-center space-y-1 transition-colors touch-target min-w-[60px]"
                >
                  <Icon
                    size={20}
                    className={`${
                      active ? 'text-white' : 'text-gray-400'
                    } transition-colors`}
                  />
                  <span
                    className={`text-xs font-medium ${
                      active ? 'text-white' : 'text-gray-400'
                    } transition-colors`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Center space for floating scan button */}
          <div className="w-16"></div>

          {/* Right side - Hand Sign and Profile */}
          <div className="flex items-center space-x-8">
            {navItems.slice(2, 4).map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex flex-col items-center space-y-1 transition-colors touch-target min-w-[60px]"
                >
                  <Icon
                    size={20}
                    className={`${
                      active ? 'text-white' : 'text-gray-400'
                    } transition-colors`}
                  />
                  <span
                    className={`text-xs font-medium ${
                      active ? 'text-white' : 'text-gray-400'
                    } transition-colors`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
        
        {/* Safe area padding for devices with home indicator */}
        <div className="h-safe-bottom bg-black/95"></div>
      </div>
    </div>
  );
}
