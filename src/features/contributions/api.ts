import { Contribution, Category, ContributionStatus } from './types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Data
let mockContributions: Contribution[] = [
  {
    id: 'c1',
    title: 'Carpool to Main Campus',
    description: 'Leaving from North Hostel at 9 AM. I have 3 empty seats in my car.',
    category: 'Carpooling',
    ownerId: 'u2',
    status: 'AVAILABLE',
    createdAt: new Date().toISOString(),
    location: 'North Hostel',
    destination: 'Main Campus',
    date: '2026-08-24',
    time: '09:00 AM',
    seatsAvailable: 3,
    owner: {
      id: 'u2',
      username: 'alex_drive',
      reputationScore: 450,
      verifiedContributions: 32,
      isVerifiedStudent: true
    }
  },
  {
    id: 'c2',
    title: 'Lending Engineering Graphics Book',
    description: 'N.D. Bhatt Engineering Drawing. Good condition. Can lend for 2 weeks.',
    category: 'Lending',
    ownerId: 'u3',
    status: 'AVAILABLE',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    condition: 'Good',
    duration: '2 weeks',
    owner: {
      id: 'u3',
      username: 'sarah_study',
      reputationScore: 210,
      verifiedContributions: 12,
      isVerifiedStudent: true
    }
  }
];

export const contributionsApi = {
  getFeed: async (category?: Category): Promise<Contribution[]> => {
    await delay(600);
    if (category) {
      return mockContributions.filter(c => c.category === category);
    }
    return mockContributions;
  },

  getById: async (id: string): Promise<Contribution> => {
    await delay(400);
    const post = mockContributions.find(c => c.id === id);
    if (!post) throw new Error('Not found');
    return post;
  },

  create: async (data: Omit<Contribution, 'id' | 'createdAt' | 'status'>): Promise<Contribution> => {
    await delay(800);
    const newContribution: Contribution = {
      ...data,
      id: `c${Date.now()}`,
      status: 'AVAILABLE',
      createdAt: new Date().toISOString()
    };
    mockContributions = [newContribution, ...mockContributions];
    return newContribution;
  },

  updateStatus: async (id: string, status: ContributionStatus): Promise<Contribution> => {
    await delay(400);
    const index = mockContributions.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Not found');
    
    mockContributions[index] = { ...mockContributions[index], status };
    return mockContributions[index];
  }
};
