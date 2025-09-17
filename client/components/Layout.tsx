import { PropsWithChildren } from 'react';
import { BottomNav } from '@/components/BottomNav';

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen-dynamic bg-background text-foreground flex flex-col">
      {/* Main content area with bottom navigation spacing */}
      <main className="flex-1 pb-24">
        <div className="pt-safe-top px-safe-left pr-safe-right">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
