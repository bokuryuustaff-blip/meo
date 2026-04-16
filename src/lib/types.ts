// MEO診断ツール 型定義

// Google Places API レスポンス関連
export interface PlaceSuggestion {
  placeId: string;
  name: string;
  address: string;
  rating?: number;
  reviewCount?: number;
}

export interface PlaceDetails {
  displayName: string;
  formattedAddress: string;
  primaryType?: string;
  types: string[];
  regularOpeningHours?: {
    periods: unknown[];
    weekdayDescriptions: string[];
  };
  internationalPhoneNumber?: string;
  websiteUri?: string;
  editorialSummary?: string;
  rating?: number;
  userRatingCount?: number;
  photos: { name: string }[];
  googleMapsUri: string;
  businessStatus?: string;
}

// スコアリング関連
export interface CategoryDetail {
  label: string;
  score: number;
  maxScore: number;
  passed: boolean;
}

export interface CategoryScore {
  score: number;
  max: number;
  details: CategoryDetail[];
}

export interface ImprovementTip {
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  impact: string;
}

export type Rank = "S" | "A" | "B" | "C";

export interface DiagnosisResult {
  storeName: string;
  address: string;
  googleMapsUrl: string;
  overallScore: number;
  rank: Rank;
  categories: {
    basicInfo: CategoryScore;
    reviews: CategoryScore;
    photos: CategoryScore;
    website: CategoryScore;
  };
  improvements: ImprovementTip[];
  diagnosedAt: string;
}
