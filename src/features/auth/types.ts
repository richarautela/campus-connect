export interface User {
  id: string;
  username: string;
  email?: string;
  branch?: string;
  reputationScore: number;
  verifiedContributions: number;
  isVerifiedStudent: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
}
