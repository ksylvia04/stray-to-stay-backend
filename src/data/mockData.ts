import { Animal, Rescuer, SuccessStory, Badge } from '../types';

export const mockAnimals: Animal[] = [
  {
    id: '1',
    name: 'Luna',
    type: 'dog',
    breed: 'Golden Retriever Mix',
    age: 2,
    size: 'large',
    gender: 'female',
    description: 'Luna is a sweet and gentle soul who loves long walks and belly rubs. She gets along well with children and other dogs. She was found abandoned but has shown incredible resilience and trust.',
    images: [
      'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg',
      'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg'
    ],
    personality: ['Friendly', 'Playful', 'Gentle', 'Loyal'],
    healthStatus: 'Excellent health, fully recovered',
    vaccinations: [
      {
        id: 'v1',
        name: 'Rabies',
        date: '2024-01-15',
        nextDue: '2025-01-15',
        veterinarian: 'Dr. Smith Animal Clinic'
      },
      {
        id: 'v2',
        name: 'DHPP',
        date: '2024-01-15',
        nextDue: '2025-01-15',
        veterinarian: 'Dr. Smith Animal Clinic'
      }
    ],
    adoptionFee: 150,
    isAdopted: false,
    dateRescued: '2024-01-10',
    location: {
      city: 'San Francisco',
      state: 'CA',
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    rescuerId: 'r1',
    energyLevel: 4,
    goodWithKids: true,
    goodWithPets: true,
    housetrained: true,
    sponsorshipAmount: 25,
    totalSponsored: 75
  },
  {
    id: '2',
    name: 'Whiskers',
    type: 'cat',
    breed: 'Tabby Mix',
    age: 3,
    size: 'medium',
    gender: 'male',
    description: 'Whiskers is an independent but affectionate cat who loves sunny windowsills and gentle pets. He was rescued from the streets and is now ready for his forever home.',
    images: [
      'https://images.pexels.com/photos/416160/pexels-photo-416160.jpeg',
      'https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg'
    ],
    personality: ['Independent', 'Calm', 'Affectionate', 'Curious'],
    healthStatus: 'Healthy, minor dental work completed',
    vaccinations: [
      {
        id: 'v3',
        name: 'FVRCP',
        date: '2024-02-01',
        nextDue: '2025-02-01',
        veterinarian: 'City Vet Clinic'
      }
    ],
    adoptionFee: 75,
    isAdopted: false,
    dateRescued: '2024-01-25',
    location: {
      city: 'Los Angeles',
      state: 'CA',
      coordinates: { lat: 34.0522, lng: -118.2437 }
    },
    rescuerId: 'r2',
    energyLevel: 2,
    goodWithKids: true,
    goodWithPets: false,
    housetrained: true,
    sponsorshipAmount: 15,
    totalSponsored: 45
  },
  {
    id: '3',
    name: 'Max',
    type: 'dog',
    breed: 'Border Collie Mix',
    age: 4,
    size: 'medium',
    gender: 'male',
    description: 'Max is an energetic and intelligent dog who loves learning new tricks and playing fetch. He needs an active family who can match his energy level.',
    images: [
      'https://images.pexels.com/photos/551628/pexels-photo-551628.jpeg',
      'https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg'
    ],
    personality: ['Energetic', 'Smart', 'Active', 'Trainable'],
    healthStatus: 'Excellent health',
    vaccinations: [
      {
        id: 'v4',
        name: 'Rabies',
        date: '2024-01-20',
        nextDue: '2025-01-20',
        veterinarian: 'Pet Care Plus'
      }
    ],
    adoptionFee: 125,
    isAdopted: false,
    dateRescued: '2024-01-15',
    location: {
      city: 'Seattle',
      state: 'WA',
      coordinates: { lat: 47.6062, lng: -122.3321 }
    },
    rescuerId: 'r1',
    energyLevel: 5,
    goodWithKids: true,
    goodWithPets: true,
    housetrained: true
  }
];

export const mockRescuers: Rescuer[] = [
  {
    id: 'r1',
    name: 'Sarah Johnson',
    organization: 'Golden Gate Animal Rescue',
    email: 'sarah@ggrescue.org',
    phone: '(555) 123-4567',
    location: {
      city: 'San Francisco',
      state: 'CA',
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    verified: true,
    rating: 4.9,
    totalRescues: 127,
    bio: 'Dedicated animal rescuer with over 8 years of experience. Specializes in large breed dogs and rehabilitation of traumatized animals.',
    profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    joinedDate: '2020-03-15',
    specializations: ['Dogs', 'Rehabilitation', 'Training']
  },
  {
    id: 'r2',
    name: 'Mike Chen',
    organization: 'LA Street Cats',
    email: 'mike@lastreetcats.org',
    phone: '(555) 987-6543',
    location: {
      city: 'Los Angeles',
      state: 'CA',
      coordinates: { lat: 34.0522, lng: -118.2437 }
    },
    verified: true,
    rating: 4.8,
    totalRescues: 89,
    bio: 'Cat specialist focusing on TNR programs and finding homes for street cats. Passionate about feline welfare and community education.',
    profileImage: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg',
    joinedDate: '2021-01-10',
    specializations: ['Cats', 'TNR', 'Medical Care']
  }
];

export const mockSuccessStories: SuccessStory[] = [
  {
    id: 's1',
    animalId: 'adopted1',
    adopterId: 'u1',
    title: 'Buddy Found His Forever Family',
    story: 'After being rescued from the streets, Buddy was shy and scared. With patience and love from his new family, he has blossomed into the most loving and playful companion. He now enjoys daily hikes and has become the neighborhood favorite!',
    images: [
      'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg',
      'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg'
    ],
    date: '2024-02-14',
    featured: true
  },
  {
    id: 's2',
    animalId: 'adopted2',
    adopterId: 'u2',
    title: 'Princess Finds Her Castle',
    story: 'Princess was found injured and malnourished. After months of medical care and rehabilitation, she found her perfect match with a retired couple who spoils her rotten. She now rules her new castle with grace and purrs!',
    images: [
      'https://images.pexels.com/photos/320014/pexels-photo-320014.jpeg'
    ],
    date: '2024-01-28',
    featured: false
  }
];

export const mockBadges: Badge[] = [
  {
    id: 'b1',
    name: 'First Adoption',
    description: 'Completed your first pet adoption',
    icon: '🏆',
    earnedAt: '2024-01-15'
  },
  {
    id: 'b2',
    name: 'Generous Heart',
    description: 'Donated over $100 to animal welfare',
    icon: '💝',
    earnedAt: '2024-02-01'
  },
  {
    id: 'b3',
    name: 'Animal Advocate',
    description: 'Shared 10 adoption posts',
    icon: '📢',
    earnedAt: '2024-02-10'
  }
];

export const applicationQuestions = [
  'What is your living situation? (apartment, house, etc.)',
  'Do you have experience with pets?',
  'How many hours per day can you dedicate to pet care?',
  'Do you have other pets? If yes, please describe.',
  'Do you have children? What are their ages?',
  'What is your activity level and lifestyle?',
  'Are you prepared for the financial responsibility of pet ownership?',
  'What would you do if you could no longer care for the pet?',
  'Do you have a veterinarian selected?',
  'Any additional information you\'d like to share?'
];