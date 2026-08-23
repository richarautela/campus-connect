import { User } from '../auth/types';

export type Category = 'Carpooling' | 'Lending' | 'Renting' | 'Doubts' | 'Mentoring' | 'Other';

export type ContributionStatus = 
  | 'AVAILABLE' 
  | 'REQUEST_PENDING' 
  | 'ACCEPTED' 
  | 'REJECTED' 
  | 'IN_PROGRESS' 
  | 'AWAITING_CONFIRMATION' 
  | 'COMPLETED' 
  | 'CANCELLED';

export interface Contribution {
  id: string;
  title: string;
  description: string;
  category: Category;
  ownerId: string;
  owner?: User; // joined data
  status: ContributionStatus;
  createdAt: string;
  
  // Specific fields can be optional
  location?: string;
  destination?: string;
  date?: string;
  time?: string;
  seatsAvailable?: number;
  
  condition?: string;
  rentalPrice?: string;
  duration?: string;
}

export interface ContributionRequest {
  id: string;
  contributionId: string;
  requesterId: string;
  requester?: User; // joined data
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  createdAt: string;
}
