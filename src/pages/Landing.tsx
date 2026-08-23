import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '../features/auth/store';
import { authApi } from '../features/auth/api';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import styles from './Landing.module.css';

const BRANCH_OPTIONS = [
  'CSE', 'CSE AIML', 'IT', 'CSE DS', 'ECE', 'Aerospace Engg.', 'ME', 
  'EEE', 'EE', 'Civil', 'MCA', 'MBA - FIN', 'MBA - GEN', 'MBA - DM', 
  'Science Course - M.Sc.', 'Humanities Course - M.A.', 'B.Pharm', 
  'D.Pharm', 'M.Pharm', 'Ph.D'
];

export const Landing = () => {
  const navigate = useNavigate();
  const { isAuthenticated, setAuth } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  
  // Form State
  const [username, setUsername] = useState('johndoe');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [branch, setBranch] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  if (isAuthenticated) {
    return <Navigate to="/feed" replace />;
  }

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!username.trim()) errs.username = 'Username is required';
    if (!password) errs.password = 'Password is required';
    
    if (!isLogin) {
      if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Valid email is required';
      if (!confirmPassword) errs.confirmPassword = 'Confirm your password';
      if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match';
      if (!branch) errs.branch = 'Branch selection is required';
    }
    
    setValidationErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!validate()) return;
    
    setLoading(true);

    try {
      if (isLogin) {
        const response = await authApi.login(username, password);
        setAuth(response.user, response.token);
      } else {
        const response = await authApi.signup({ username, email, branch, password });
        setAuth(response.user, response.token);
      }
      navigate('/feed');
    } catch (err) {
      setError('Invalid credentials or network error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Animated Background Gradients */}
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      
      <div className={styles.content}>
        <motion.div 
          className={styles.hero}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.logoBadge}>Campus Connect</div>
          <h1 className={styles.title}>
            If I help you today, <br />
            <span className={styles.textHighlight}>someone will help me tomorrow.</span>
          </h1>
          <p className={styles.description}>
            A verified student-to-student contribution network to build trust, share resources, and grow your reputation across campus.
          </p>
        </motion.div>

        <motion.div 
          className={styles.formContainer}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className={styles.card}>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              
              <form onSubmit={handleSubmit} className={styles.form}>
                <AnimatePresence mode="popLayout">
                  <motion.div key="username" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Input
                      label="Username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      error={validationErrors.username}
                      autoComplete="off"
                    />
                  </motion.div>

                  {!isLogin && (
                    <motion.div key="email" layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                      <Input
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={validationErrors.email}
                      />
                    </motion.div>
                  )}

                  <motion.div key="password" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Input
                      label="Password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      error={validationErrors.password}
                    />
                  </motion.div>

                  {!isLogin && (
                    <motion.div key="confirmPassword" layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                      <Input
                        label="Confirm Password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        error={validationErrors.confirmPassword}
                      />
                    </motion.div>
                  )}

                  {!isLogin && (
                    <motion.div key="branch" layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                      <div className="flex flex-col gap-1 w-full">
                        <label className="text-sm font-medium text-gray-900">Branch</label>
                        <select 
                          className={`${styles.select} ${validationErrors.branch ? styles.selectError : ''}`}
                          value={branch}
                          onChange={(e) => setBranch(e.target.value)}
                        >
                          <option value="" disabled>Select your branch...</option>
                          {BRANCH_OPTIONS.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                        {validationErrors.branch && <span className="text-xs text-danger-600 mt-[2px]">{validationErrors.branch}</span>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && <p className={styles.error}>{error}</p>}

                <motion.div layout className="pt-2">
                  <Button type="submit" fullWidth disabled={loading}>
                    {loading ? 'Processing...' : (isLogin ? 'Log In' : 'Sign Up')}
                  </Button>
                </motion.div>
              </form>

              <div className={styles.toggle}>
                <span className="text-muted">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                </span>
                <Button variant="ghost" onClick={() => {
                  setIsLogin(!isLogin);
                  setValidationErrors({});
                  setError('');
                }} size="sm">
                  {isLogin ? 'Sign up' : 'Log in'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
