export interface PortfolioItem {
  id: string;
  category: string;
  title: string;
  description: string;
  properties: string[];
  image: string;
}

export interface Leader {
  name: string;
  title: string;
  image: string;
  bio?: string;
}
