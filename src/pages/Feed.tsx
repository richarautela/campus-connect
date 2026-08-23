import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Car, Book, Home as HomeIcon, HelpCircle, Users, LayoutGrid, AlertCircle } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Button } from '../components/ui/Button';
import { contributionsApi } from '../features/contributions/api';
import { Category } from '../features/contributions/types';
import { ContributionCard } from '../features/contributions/components/ContributionCard';

const CATEGORIES: { name: Category | 'All', icon: React.ReactNode }[] = [
  { name: 'All', icon: <LayoutGrid size={16} /> },
  { name: 'Carpooling', icon: <Car size={16} /> },
  { name: 'Lending', icon: <Book size={16} /> },
  { name: 'Renting', icon: <HomeIcon size={16} /> },
  { name: 'Doubts', icon: <HelpCircle size={16} /> },
  { name: 'Mentoring', icon: <Users size={16} /> },
];

export const Feed = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const { data: contributions, isLoading, isError } = useQuery({
    queryKey: ['contributions', activeCategory],
    queryFn: () => contributionsApi.getFeed(activeCategory === 'All' ? undefined : activeCategory)
  });

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Contribution Feed</h1>
          <p className="text-muted mt-2">Discover help or offer your assistance to peers.</p>
        </div>
        <Link to="/create">
          <Button className="shadow-lg shadow-primary-500/20">Offer Help / Request</Button>
        </Link>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {CATEGORIES.map(category => (
          <Button
            key={category.name}
            variant={activeCategory === category.name ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveCategory(category.name)}
            className="rounded-full"
          >
            {category.icon}
            <span>{category.name}</span>
          </Button>
        ))}
      </div>

      {isLoading && (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      )}

      {isError && (
        <div className="flex justify-center py-12">
          <div className="bg-danger-100 text-danger-600 p-4 rounded-lg flex items-center gap-2">
            <AlertCircle size={20} />
            <p>Failed to load contributions. Please try again.</p>
          </div>
        </div>
      )}

      {contributions && contributions.length === 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-xl border border-dashed border-gray-300"
        >
          <div className="w-16 h-16 bg-primary-50 text-primary-500 rounded-full flex items-center justify-center mb-4">
            {CATEGORIES.find(c => c.name === activeCategory)?.icon}
          </div>
          <p className="text-xl font-semibold mb-2 text-gray-900">No contributions found</p>
          <p className="text-muted mb-6 max-w-sm">There are currently no active posts in this category. Be the first to start the chain of help!</p>
          <Link to="/create">
            <Button variant="outline">Create a Post</Button>
          </Link>
        </motion.div>
      )}

      <div className="flex flex-col gap-6">
        <AnimatePresence mode="popLayout">
          {contributions?.map((contribution, index) => (
            <motion.div
              key={contribution.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
            >
              <ContributionCard contribution={contribution} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
};
