export interface UserProfile {
  budget: string;
  interests: string[];
  days: number;
  transport: string;
  eco: boolean;
  region: string;
}

export interface Place {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  budgetLevel: 'Low' | 'Medium' | 'High';
  category: 'Activity' | 'Food' | 'Transport';
  region: string;
}

export interface ItinerarySlot {
  time: string;
  place: Place;
}

export interface ItineraryDay {
  day: number;
  slots: ItinerarySlot[];
}
