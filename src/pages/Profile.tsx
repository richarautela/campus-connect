import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, useSpring, useTransform } from 'framer-motion';
import { AppLayout } from '../components/layout/AppLayout';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAuthStore } from '../features/auth/store';
import { ActivityGraph } from '../features/profile/components/ActivityGraph';
import { User, ShieldCheck, Star } from 'lucide-react';

export const Profile = () => {
  const { userId } = useParams();
  const { user: currentUser } = useAuthStore();
  
  const isSelf = currentUser?.id === userId;
  const profileUser = isSelf ? currentUser : {
    id: userId,
    username: 'student_123',
    branch: 'CSE',
    reputationScore: 120,
    verifiedContributions: 15,
    isVerifiedStudent: true
  };

  const scoreSpring = useSpring(0, { bounce: 0, duration: 2000 });
  const displayScore = useTransform(scoreSpring, Math.round);

  useEffect(() => {
    if (profileUser) {
      scoreSpring.set(profileUser.reputationScore);
    }
  }, [profileUser, scoreSpring]);

  if (!profileUser) return null;

  return (
    <AppLayout>
      <motion.div 
        className="flex flex-col md:flex-row gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Left Column - User Details */}
        <div className="w-full md:w-1/3 flex flex-col gap-6">
          <Card className="overflow-visible relative">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary-500 to-primary-700 rounded-t-xl" />
            <CardContent className="pt-12 flex flex-col items-center text-center relative z-10">
              <div className="w-28 h-28 bg-white border-4 border-white text-primary-700 rounded-full flex items-center justify-center mb-4 shadow-md overflow-hidden">
                <User size={64} className="text-gray-300" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{profileUser.username}</h2>
              {profileUser.branch && <p className="text-gray-500 font-medium">{profileUser.branch}</p>}
              
              {profileUser.isVerifiedStudent && (
                <div className="flex items-center gap-1 mt-3 text-success-600 font-semibold bg-success-100 px-3 py-1 rounded-full text-sm">
                  <ShieldCheck size={16} />
                  <span>Verified Student</span>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-6 flex items-center gap-2 text-gray-900">
                <Star className="text-warning-600 fill-warning-600" size={20} />
                Reputation Overview
              </h3>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Contribution Score</span>
                <motion.span className="font-bold text-2xl text-primary-600">
                  {displayScore}
                </motion.span>
              </div>
              
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600 font-medium">Verified Contributions</span>
                <Badge variant="success" className="text-sm px-2 py-1">{profileUser.verifiedContributions}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Activity */}
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          <ActivityGraph score={profileUser.reputationScore} />
          
          <div className="mt-4">
            <h3 className="text-xl font-bold mb-4 text-gray-900">Recent Verified History</h3>
            <Card className="border-dashed border-2 border-gray-200 bg-gray-50/50">
              <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Star size={32} className="text-gray-300" />
                </div>
                <p className="text-gray-500 font-medium max-w-sm">
                  Recent contribution history will appear here once interactions are fully completed and verified.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </AppLayout>
  );
};
