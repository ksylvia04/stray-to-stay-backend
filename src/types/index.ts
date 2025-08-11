export interface Animal {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'rabbit' | 'bird' | 'other';
  breed: string;
  age: number;
  size: 'small' | 'medium' | 'large';
  gender: 'male' | 'female';
  description: string;
  images: string[];
  personality: string[];
  healthStatus: string;
  vaccinations: Vaccination[];
  adoptionFee: number;
  isAdopted: boolean;
  dateRescued: string;
  location: Location;
  rescuerId: string;
  specialNeeds?: string;
  energyLevel: 1 | 2 | 3 | 4 | 5;
  goodWithKids: boolean;
  goodWithPets: boolean;
  housetrained: boolean;
  sponsorshipAmount?: number;
  totalSponsored?: number;
}

export interface Vaccination {
  id: string;
  name: string;
  date: string;
  nextDue?: string;
  veterinarian: string;
}

export interface Location {
  city: string;
  state: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Rescuer {
  id: string;
  name: string;
  organization?: string;
  email: string;
  phone: string;
  location: Location;
  verified: boolean;
  rating: number;
  totalRescues: number;
  bio: string;
  profileImage: string;
  joinedDate: string;
  specializations: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location: Location;
  lifestyle: UserLifestyle;
  preferences: AdoptionPreferences;
  profileImage?: string;
  points: number;
  level: number;
  badges: Badge[];
  adoptionHistory: string[];
  donationHistory: Donation[];
}

export interface UserLifestyle {
  livingSpace: 'apartment' | 'house' | 'farm';
  yardSize: 'none' | 'small' | 'medium' | 'large';
  activityLevel: 1 | 2 | 3 | 4 | 5;
  workSchedule: 'full-time' | 'part-time' | 'remote' | 'retired';
  hasChildren: boolean;
  hasOtherPets: boolean;
  experienceLevel: 'beginner' | 'intermediate' | 'expert';
  timeAvailable: number; // hours per day
}

export interface AdoptionPreferences {
  animalTypes: string[];
  sizePreference: string[];
  ageRange: { min: number; max: number };
  maxDistance: number; // in miles
  specialNeedsOk: boolean;
  maxAdoptionFee: number;
}

export interface AdoptionApplication {
  id: string;
  animalId: string;
  applicantId: string;
  rescuerId: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  submittedAt: string;
  responses: ApplicationResponse[];
  notes?: string;
}

export interface ApplicationResponse {
  question: string;
  answer: string;
}

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  message: string;
  timestamp: string;
  type: 'text' | 'image' | 'application';
}

export interface Chat {
  id: string;
  animalId: string;
  adopterId: string;
  rescuerId: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
}

export interface Donation {
  id: string;
  donorId: string;
  animalId?: string;
  amount: number;
  type: 'one-time' | 'monthly' | 'sponsorship';
  date: string;
  message?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface SuccessStory {
  id: string;
  animalId: string;
  adopterId: string;
  title: string;
  story: string;
  images: string[];
  date: string;
  featured: boolean;
}

export interface EmergencyRescue {
  id: string;
  reporterId: string;
  location: Location;
  description: string;
  images: string[];
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'assigned' | 'rescued' | 'closed';
  submittedAt: string;
  assignedRescuerId?: string;
}

export interface AIMatchResult {
  animalId: string;
  matchScore: number;
  reasons: string[];
  concerns?: string[];
}