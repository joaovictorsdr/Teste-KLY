
export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: 'admin' | 'client' | 'manager';
}

export interface Report {
  id: string;
  name: string;
  type: 'Performance' | 'Conteúdo';
  period: string;
  generatedAt: string;
  status: 'Completed' | 'Processing';
}

export interface Campaign {
  id: string;
  name: string;
  status: 'ATIVA' | 'AGENDADA' | 'PAUSADA';
  objective: string;
  spend: number;
  platform: 'Meta' | 'Google' | 'LinkedIn' | 'TikTok';
}

export interface DashboardStats {
  roas: number;
  spend: number;
  clicks: number;
  conversions: number;
  roi: number;
}
