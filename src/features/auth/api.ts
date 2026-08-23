import { User, AuthResponse } from './types';

// Mock delay to simulate network request
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const MOCK_USER: User = {
  id: 'u1',
  username: 'johndoe',
  email: 'john@college.edu',
  branch: 'Computer Science',
  reputationScore: 120,
  verifiedContributions: 15,
  isVerifiedStudent: true,
};

export const authApi = {
  login: async (username: string, password: string):Promise<AuthResponse> => {
    await delay(800);
    if (username === 'admin' || username === 'johndoe') {
      return {
        user: MOCK_USER,
        token: 'mock-jwt-token-12345'
      };
    }
    throw new Error('Invalid credentials');
  },
  
  signup: async (data: any): Promise<AuthResponse> => {
    await delay(800);
    return {
      user: { ...MOCK_USER, username: data.username },
      token: 'mock-jwt-token-new'
    };
  }
};
