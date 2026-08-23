import React, { ReactNode } from 'react';
import { Navbar } from './Navbar';
import styles from './AppLayout.module.css';

interface AppLayoutProps {
  children: ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.main}>
        <div className="container">
          {children}
        </div>
      </main>
    </div>
  );
};
