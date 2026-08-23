import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { formatDistanceToNow } from 'date-fns';
import { ShieldCheck, User as UserIcon, CheckCircle2, XCircle, PlayCircle, CheckSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppLayout } from '../components/layout/AppLayout';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { contributionsApi } from '../features/contributions/api';
import { useAuthStore } from '../features/auth/store';
import { ContributionStatus } from '../features/contributions/types';

export const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  const { data: post, isLoading, isError } = useQuery({
    queryKey: ['contribution', id],
    queryFn: () => contributionsApi.getById(id!)
  });

  const updateStatusMutation = useMutation({
    mutationFn: (newStatus: ContributionStatus) => contributionsApi.updateStatus(id!, newStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contribution', id] });
      queryClient.invalidateQueries({ queryKey: ['contributions'] });
    }
  });

  if (isLoading) return (
    <AppLayout>
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    </AppLayout>
  );
  
  if (isError || !post) return (
    <AppLayout>
      <div className="p-8 text-center text-danger-600 font-medium">Post not found</div>
    </AppLayout>
  );

  const isOwner = user?.id === post.ownerId;
  const timeAgo = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });

  const handleAction = (newStatus: ContributionStatus) => {
    updateStatusMutation.mutate(newStatus);
  };

  const renderActionButtons = () => {
    if (isOwner) {
      switch (post.status) {
        case 'AVAILABLE':
          return <Button variant="outline" disabled className="bg-gray-50">Waiting for requests...</Button>;
        case 'REQUEST_PENDING':
          return (
            <div className="flex gap-3 w-full sm:w-auto">
              <Button variant="outline" onClick={() => handleAction('REJECTED')} className="flex-1 sm:flex-none border-danger-200 text-danger-600 hover:bg-danger-50">
                <XCircle size={18} /> Reject
              </Button>
              <Button onClick={() => handleAction('ACCEPTED')} className="flex-1 sm:flex-none bg-success-600 hover:bg-success-700 border-success-600 shadow-success-600/20 shadow-lg">
                <CheckCircle2 size={18} /> Accept Request
              </Button>
            </div>
          );
        case 'ACCEPTED':
          return (
            <Button onClick={() => handleAction('IN_PROGRESS')} className="w-full sm:w-auto">
              <PlayCircle size={18} /> Start Contribution
            </Button>
          );
        case 'IN_PROGRESS':
          return (
            <Button onClick={() => handleAction('AWAITING_CONFIRMATION')} className="w-full sm:w-auto">
              <CheckSquare size={18} /> Mark as Done (Awaiting Confirm)
            </Button>
          );
        case 'AWAITING_CONFIRMATION':
          return <Button variant="outline" disabled className="bg-warning-50 border-warning-200 text-warning-700">Waiting for other party to confirm</Button>;
        case 'COMPLETED':
          return <Badge variant="success" className="px-4 py-2 text-sm"><CheckCircle2 size={16} className="mr-1 inline"/> Verified Complete</Badge>;
        default:
          return null;
      }
    } else {
      switch (post.status) {
        case 'AVAILABLE':
          return <Button onClick={() => handleAction('REQUEST_PENDING')} className="w-full sm:w-auto shadow-primary-500/30 shadow-lg">Request Help</Button>;
        case 'REQUEST_PENDING':
          return <Button variant="outline" disabled className="w-full sm:w-auto bg-gray-50 text-gray-500">Request Sent. Waiting for response...</Button>;
        case 'ACCEPTED':
        case 'IN_PROGRESS':
          return <Button variant="outline" disabled className="w-full sm:w-auto bg-primary-50 border-primary-200 text-primary-700">In Progress</Button>;
        case 'AWAITING_CONFIRMATION':
          return (
            <Button onClick={() => handleAction('COMPLETED')} className="w-full sm:w-auto bg-success-600 hover:bg-success-700 border-success-600 shadow-success-600/30 shadow-lg">
              <CheckCircle2 size={18} /> Confirm Completion
            </Button>
          );
        case 'COMPLETED':
          return <Badge variant="success" className="px-4 py-2 text-sm"><CheckCircle2 size={16} className="mr-1 inline"/> Verified Complete</Badge>;
        default:
          return null;
      }
    }
  };

  return (
    <AppLayout>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto flex flex-col gap-6"
      >
        <Button variant="ghost" onClick={() => navigate(-1)} className="self-start text-gray-500 hover:text-gray-900 -ml-4">
          &larr; Back to Feed
        </Button>

        <Card className="shadow-lg border-0 ring-1 ring-gray-200 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary-400 to-primary-600" />
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div className="flex flex-col gap-2">
                <Badge variant="primary" className="self-start bg-primary-50 text-primary-700 border border-primary-200">{post.category}</Badge>
                <CardTitle className="text-2xl sm:text-3xl leading-tight text-gray-900">{post.title}</CardTitle>
              </div>
              <Badge variant={post.status === 'AVAILABLE' ? 'success' : 'default'} className="text-sm px-3 py-1 shadow-sm whitespace-nowrap">
                {post.status.replace('_', ' ')}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-8">
            <div className="prose prose-sm max-w-none text-gray-600">
              <p className="text-base whitespace-pre-wrap">{post.description}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-gray-50 p-5 rounded-xl border border-gray-100">
              {post.location && <div><span className="text-xs text-gray-500 font-medium uppercase tracking-wider block mb-1">From</span> <span className="font-semibold text-gray-900">{post.location}</span></div>}
              {post.destination && <div><span className="text-xs text-gray-500 font-medium uppercase tracking-wider block mb-1">To</span> <span className="font-semibold text-gray-900">{post.destination}</span></div>}
              {post.date && <div><span className="text-xs text-gray-500 font-medium uppercase tracking-wider block mb-1">Date</span> <span className="font-semibold text-gray-900">{post.date}</span></div>}
              {post.time && <div><span className="text-xs text-gray-500 font-medium uppercase tracking-wider block mb-1">Time</span> <span className="font-semibold text-gray-900">{post.time}</span></div>}
              {post.condition && <div><span className="text-xs text-gray-500 font-medium uppercase tracking-wider block mb-1">Condition</span> <span className="font-semibold text-gray-900">{post.condition}</span></div>}
              {post.duration && <div><span className="text-xs text-gray-500 font-medium uppercase tracking-wider block mb-1">Duration</span> <span className="font-semibold text-gray-900">{post.duration}</span></div>}
              {post.rentalPrice && <div><span className="text-xs text-gray-500 font-medium uppercase tracking-wider block mb-1">Price</span> <span className="font-bold text-success-600 text-lg">₹{post.rentalPrice}</span></div>}
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white shadow-sm">
              <div className="w-12 h-12 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center">
                <UserIcon size={24} />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-lg flex items-center gap-1 text-gray-900">
                  {post.owner?.username}
                  {post.owner?.isVerifiedStudent && <ShieldCheck size={18} className="text-success-500" />}
                </div>
                <div className="text-sm text-gray-500 flex flex-wrap gap-x-4 gap-y-1">
                  <span className="flex items-center gap-1">Reputation: <strong className="text-gray-900">{post.owner?.reputationScore}</strong></span>
                  <span>Posted {timeAgo}</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex text-gray-500 hover:text-gray-900">
                View Profile
              </Button>
            </div>
          </CardContent>
          <CardFooter className="justify-end border-t border-gray-100 bg-gray-50 p-4 sm:p-6">
            {renderActionButtons()}
          </CardFooter>
        </Card>
      </motion.div>
    </AppLayout>
  );
};
