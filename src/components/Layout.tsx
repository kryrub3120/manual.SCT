import { type ReactNode } from 'react';
import { LAYOUT_STYLES } from '../styles/style-guide';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-dark-primary">
      <div className="flex h-screen">
        {/* Sidebar will be rendered by parent component */}
        <main className={LAYOUT_STYLES.content}>
          {children}
        </main>
      </div>
    </div>
  );
};
