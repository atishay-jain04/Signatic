import { Bell } from 'lucide-react';

const notifications = [
  { id: 1, text: 'Aryan Verma translated English to ISL', time: '20 mins ago' },
  { id: 2, text: 'Aryaveer Ralhan translated ISL to English', time: '6 hours ago' },
  { id: 3, text: 'Vaani Foundation scheduled a live session on ISL', time: 'Yesterday' },
];

export default function Notifications() {
  return (
    <div className="mobile-container">
      <div className="mobile-padding pt-4 sm:pt-6 pb-28 sm:pb-32">
        <div className="flex items-center space-x-3 mb-4 sm:mb-6">
          <Bell className="text-white w-5 h-5 sm:w-6 sm:h-6" />
          <h1 className="text-xl sm:text-2xl font-bold">Notifications</h1>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className="bg-card/60 border border-border/20 rounded-xl p-3 sm:p-4 touch-target">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-profile-blue rounded-full flex-shrink-0 mt-1" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-relaxed">{n.text}</p>
                  <span className="text-xs text-muted-foreground mt-2 block">{n.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
