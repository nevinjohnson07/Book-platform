export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  rating: number;
  reviewCount: number;
  genres: string[];
  isbn?: string;
  pages?: number;
  language?: string;
  published?: string;
  synopsis?: string;
  publishedYear: string;
  keyLabel?: string; // e.g. "Similar Genre", "Top Classic", "Historical Fiction", "Dystopian Theme", etc.
  description?: string;
}

export interface Review {
  id: string;
  reviewerName: string;
  reviewerInitials: string;
  reviewerAvatar?: string;
  rating: number;
  timeAgo: string;
  content: string;
  helpfulCount: number;
  commentCount: number;
}

export interface UserActivity {
  id: string;
  type: "finished" | "note" | "started";
  bookTitle: string;
  detail: string;
  timeLabel: string;
  progressPercent?: number;
  rating?: number;
  coverUrl?: string;
}

export interface UserProfile {
  name: string;
  avatarUrl: string;
  bio: string;
  userTitle: string;
  purchases: string[]; // Book IDs
  recentActivity: UserActivity[];
  searchHistory: string[];
}
