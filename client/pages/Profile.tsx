import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';

export default function Profile() {
  return (
    <div className="pb-28 sm:pb-32">
      {/* Header image with abstract background */}
      <div className="relative h-64 sm:h-80">
        <div className="absolute inset-0 bg-gradient-translate" />
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop"
          alt="profile cover"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <button className="absolute top-4 sm:top-6 left-4 sm:left-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 flex items-center justify-center touch-target">
          <Settings className="text-white" size={18} />
        </button>
      </div>

      {/* Profile card */}
      <div className="px-4 sm:px-6 md:px-8 -mt-12 sm:-mt-16">
        <div className="bg-background/80 backdrop-blur rounded-2xl p-4 sm:p-6 border border-border/30">
          {/* Profile picture */}
          <div className="flex items-start space-x-4 mb-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-white/20 flex-shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=96&h=96&fit=crop&crop=face"
                alt="Alex Rivera"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to colored background if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.classList.add('bg-profile-blue');
                    parent.innerHTML = '<div class="w-full h-full bg-gray-600 rounded-full"></div>';
                  }
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl font-extrabold truncate">Alex Rivera</h1>
              <p className="text-timestamp-grey mt-1">@alexrivera_dev</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 text-center mt-4 sm:mt-6 gap-2">
            <div className="py-2">
              <p className="text-xl sm:text-2xl font-bold">96</p>
              <p className="text-cyan-scan/90 text-xs sm:text-sm">Translations</p>
            </div>
            <div className="border-l border-border/30 py-2">
              <p className="text-xl sm:text-2xl font-bold">420</p>
              <p className="text-cyan-scan/90 text-xs sm:text-sm">Friends</p>
            </div>
            <div className="border-l border-border/30 py-2">
              <p className="text-xl sm:text-2xl font-bold">1024</p>
              <p className="text-cyan-scan/90 text-xs sm:text-sm">Posts</p>
            </div>
          </div>

          <p className="text-profile-blue mt-4 sm:mt-6 font-medium text-sm sm:text-base">Software Engineer // ISL Advocate</p>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
            Passionate about bridging communication gaps through technology. I develop accessible solutions that connect communities and believe in the power of inclusive design to create meaningful interactions between hearing and deaf communities.
          </p>
        </div>
      </div>
    </div>
  );
}
