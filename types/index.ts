export type User = {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
};

export type AdminStats = {
  activeUsers: number;
  pendingApprovals: number;
  systemLoad: string;
};
