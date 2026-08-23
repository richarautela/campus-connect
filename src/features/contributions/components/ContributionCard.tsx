import React from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { MapPin, Calendar, Clock, Users, BookOpen, ShieldCheck } from 'lucide-react';
import { Contribution } from '../types';
import { Card, CardHeader, CardContent, CardFooter, CardTitle } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';

interface ContributionCardProps {
  contribution: Contribution;
}

export const ContributionCard = ({ contribution }: ContributionCardProps) => {
  const timeAgo = formatDistanceToNow(new Date(contribution.createdAt), { addSuffix: true });

  const renderSpecificDetails = () => {
    switch (contribution.category) {
      case 'Carpooling':
        return (
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
            <div className="flex items-center gap-1"><MapPin size={16} className="text-primary-500"/> {contribution.location} → {contribution.destination}</div>
            <div className="flex items-center gap-1"><Calendar size={16} className="text-primary-500"/> {contribution.date}</div>
            <div className="flex items-center gap-1"><Clock size={16} className="text-primary-500"/> {contribution.time}</div>
            <div className="flex items-center gap-1"><Users size={16} className="text-primary-500"/> {contribution.seatsAvailable} seats</div>
          </div>
        );
      case 'Lending':
      case 'Renting':
        return (
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
            <div className="flex items-center gap-1"><BookOpen size={16} className="text-primary-500"/> {contribution.condition} condition</div>
            <div className="flex items-center gap-1"><Clock size={16} className="text-primary-500"/> {contribution.duration}</div>
            {contribution.rentalPrice && <div className="font-semibold text-success-600">₹{contribution.rentalPrice}</div>}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="hover:border-primary-200 cursor-pointer">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start gap-4">
          <div className="flex flex-col items-start gap-2">
            <Badge variant="primary" className="bg-primary-50 text-primary-700 border border-primary-200">{contribution.category}</Badge>
            <CardTitle className="text-xl leading-tight">{contribution.title}</CardTitle>
          </div>
          <Badge variant={contribution.status === 'AVAILABLE' ? 'success' : 'default'} className="whitespace-nowrap shadow-sm">
            {contribution.status.replace('_', ' ')}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <p className="text-gray-600 line-clamp-2">{contribution.description}</p>
        {renderSpecificDetails()}
      </CardContent>
      <CardFooter className="justify-between bg-gray-50/50 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-xs">
            {contribution.owner?.username.substring(0,2).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-gray-900">{contribution.owner?.username}</span>
              {contribution.owner?.isVerifiedStudent && (
                <ShieldCheck size={14} className="text-success-500" />
              )}
            </div>
            <span className="text-xs text-gray-500">{timeAgo}</span>
          </div>
        </div>
        <Link to={`/post/${contribution.id}`}>
          <Button size="sm" variant={contribution.status === 'AVAILABLE' ? 'primary' : 'secondary'} className={contribution.status === 'AVAILABLE' ? 'shadow-md shadow-primary-500/20' : ''}>
            {contribution.status === 'AVAILABLE' ? 'Request Help' : 'View Details'}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};
