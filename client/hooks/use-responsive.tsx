import { ReactNode } from 'react';
import { useIsMobile, useIsSmallMobile } from './use-mobile';

interface ResponsiveProps {
  mobile?: ReactNode;
  desktop?: ReactNode;
  smallMobile?: ReactNode;
  children?: ReactNode;
}

export function Responsive({ mobile, desktop, smallMobile, children }: ResponsiveProps) {
  const isMobile = useIsMobile();
  const isSmallMobile = useIsSmallMobile();

  if (isSmallMobile && smallMobile) {
    return <>{smallMobile}</>;
  }

  if (isMobile && mobile) {
    return <>{mobile}</>;
  }

  if (!isMobile && desktop) {
    return <>{desktop}</>;
  }

  return <>{children}</>;
}

interface MobileOnlyProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function MobileOnly({ children, fallback = null }: MobileOnlyProps) {
  const isMobile = useIsMobile();
  return <>{isMobile ? children : fallback}</>;
}

interface DesktopOnlyProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function DesktopOnly({ children, fallback = null }: DesktopOnlyProps) {
  const isMobile = useIsMobile();
  return <>{!isMobile ? children : fallback}</>;
}

export default Responsive;
