import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Bell, User as UserIcon, Home } from 'lucide-react';
import { useAuthStore } from '../../features/auth/store';
import { Button } from '../ui/Button';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContent}`}>
        <Link to="/feed" className={styles.brand}>
          Campus Connect
        </Link>
        
        <div className={styles.navLinks}>
          <Link to="/feed" className={styles.navLink}>
            <Home size={20} />
            <span className={styles.navText}>Feed</span>
          </Link>
          
          <Link to="/notifications" className={styles.navLink}>
            <Bell size={20} />
            <span className={styles.navText}>Alerts</span>
          </Link>
          
          <Link to={`/profile/${user.id}`} className={styles.navLink}>
            <UserIcon size={20} />
            <span className={styles.navText}>Profile</span>
          </Link>
          
          <div className={styles.reputationBadge}>
            Score: {user.reputationScore}
          </div>
          
          <Button variant="ghost" size="sm" onClick={handleLogout} className={styles.logoutBtn}>
            <LogOut size={18} />
          </Button>
        </div>
      </div>
    </nav>
  );
};
