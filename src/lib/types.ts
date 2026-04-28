export type Platform = {
  id: string;
  name: string;
  logoUrl: string;
  buyPrice: number;
  sellPrice: number;
  spread: number;
  minTradeGrams: number;
  commission: string;
  rating: number;
  reviewCount: number;
  lastUpdated: string;
};

export type PlatformDetail = Platform & {
  description: string;
  features: string[];
  website: string;
  established: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};
