import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import { AnimalCard } from './components/AnimalCard';
import { AnimalModal } from './components/AnimalModal';
import { AIMatchCard } from './components/AIMatchCard';
import { UserProfile } from './components/UserProfile';
import { ChatInterface } from './components/ChatInterface';
import { AdoptionApplication } from './components/AdoptionApplication';
import { EmergencyRescueForm } from './components/EmergencyRescueForm';
import { DonationModal } from './components/DonationModal';
import { SuccessStories } from './components/SuccessStories';
import { Footer } from './components/Footer';
import { mockAnimals, mockRescuers, mockSuccessStories } from './data/mockData';
import { Animal, User, Chat, ChatMessage, AIMatchResult, ApplicationResponse, EmergencyRescue } from './types';
import { filterAnimals } from './utils/filters';
import { AIMatchingService } from './services/aiMatching';
import { GamificationService } from './services/gamification';
import { Heart, AlertTriangle, Gift, User as UserIcon, Sparkles } from 'lucide-react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'matches' | 'profile' | 'chat' | 'emergency'>('home');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [sizeFilter, setSizeFilter] = useState('');
  const [ageFilter, setAgeFilter] = useState('');
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredAnimals, setFilteredAnimals] = useState<Animal[]>(mockAnimals);
  const [aiMatches, setAiMatches] = useState<AIMatchResult[]>([]);
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [isEmergencyFormOpen, setIsEmergencyFormOpen] = useState(false);
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [donationAnimal, setDonationAnimal] = useState<Animal | null>(null);
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  
  // Mock user data
  const [currentUser, setCurrentUser] = useState<User>({
    id: 'user1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    location: {
      city: 'San Francisco',
      state: 'CA',
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    lifestyle: {
      livingSpace: 'house',
      yardSize: 'medium',
      activityLevel: 4,
      workSchedule: 'remote',
      hasChildren: false,
      hasOtherPets: false,
      experienceLevel: 'intermediate',
      timeAvailable: 6
    },
    preferences: {
      animalTypes: ['dog', 'cat'],
      sizePreference: ['medium', 'large'],
      ageRange: { min: 1, max: 5 },
      maxDistance: 50,
      specialNeedsOk: true,
      maxAdoptionFee: 200
    },
    points: 750,
    level: 8,
    badges: [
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
      }
    ],
    adoptionHistory: ['prev1', 'prev2'],
    donationHistory: [
      {
        id: 'd1',
        donorId: 'user1',
        amount: 150,
        type: 'one-time',
        date: '2024-01-20'
      }
    ]
  });

  useEffect(() => {
    const filtered = filterAnimals(mockAnimals, searchTerm, typeFilter, sizeFilter, ageFilter);
    setFilteredAnimals(filtered);
    
    // Generate AI matches
    const matches = AIMatchingService.getMatchedAnimals(mockAnimals, currentUser);
    setAiMatches(matches);
  }, [searchTerm, typeFilter, sizeFilter, ageFilter, currentUser]);

  const handleLearnMore = (animal: Animal) => {
    setSelectedAnimal(animal);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAnimal(null);
  };

  const handleStartChat = (animalId: string) => {
    const animal = mockAnimals.find(a => a.id === animalId);
    const rescuer = mockRescuers.find(r => r.id === animal?.rescuerId);
    
    if (animal && rescuer) {
      const chat: Chat = {
        id: `chat-${animalId}`,
        animalId,
        adopterId: currentUser.id,
        rescuerId: rescuer.id,
        unreadCount: 0
      };
      setCurrentChat(chat);
      setCurrentView('chat');
      setChatMessages([]);
    }
  };

  const handleSendMessage = (message: string) => {
    if (!currentChat) return;
    
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      chatId: currentChat.id,
      senderId: currentUser.id,
      message,
      timestamp: new Date().toISOString(),
      type: 'text'
    };
    
    setChatMessages(prev => [...prev, newMessage]);
  };

  const handleSendApplication = () => {
    setIsApplicationOpen(true);
  };

  const handleSubmitApplication = (responses: ApplicationResponse[]) => {
    // In a real app, this would submit to a backend
    console.log('Application submitted:', responses);
    
    // Award points for application
    const points = GamificationService.awardPoints(currentUser, 'complete_profile');
    setCurrentUser(prev => ({
      ...prev,
      points: prev.points + points,
      level: GamificationService.calculateLevel(prev.points + points)
    }));
  };

  const handleEmergencySubmit = (rescue: Omit<EmergencyRescue, 'id' | 'reporterId' | 'submittedAt' | 'status'>) => {
    // In a real app, this would submit to a backend
    console.log('Emergency rescue submitted:', rescue);
    
    // Award points for emergency report
    const points = GamificationService.awardPoints(currentUser, 'emergency_report');
    setCurrentUser(prev => ({
      ...prev,
      points: prev.points + points,
      level: GamificationService.calculateLevel(prev.points + points)
    }));
  };

  const handleDonate = (amount: number, type: 'one-time' | 'monthly' | 'sponsorship', animalId?: string) => {
    // In a real app, this would process payment
    console.log('Donation:', { amount, type, animalId });
    
    // Award points for donation
    const points = GamificationService.awardPoints(currentUser, type === 'sponsorship' ? 'sponsorship' : 'donation');
    setCurrentUser(prev => ({
      ...prev,
      points: prev.points + points,
      level: GamificationService.calculateLevel(prev.points + points),
      donationHistory: [...prev.donationHistory, {
        id: `d-${Date.now()}`,
        donorId: prev.id,
        animalId,
        amount,
        type,
        date: new Date().toISOString()
      }]
    }));
  };

  const handleOpenDonation = (animal?: Animal) => {
    setDonationAnimal(animal || null);
    setIsDonationModalOpen(true);
  };

  const availableAnimals = filteredAnimals.filter(animal => !animal.isAdopted);
  const featuredAnimals = mockAnimals.slice(0, 3).filter(animal => !animal.isAdopted);
  const topMatches = aiMatches.slice(0, 6);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'matches':
        return renderAIMatches();
      case 'profile':
        return <UserProfile user={currentUser} onUpdateUser={setCurrentUser} />;
      case 'chat':
        return renderChat();
      default:
        return renderHome();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Navigation Bar */}
      <div className="bg-white shadow-sm border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-8 py-4">
            <button
              onClick={() => setCurrentView('home')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                currentView === 'home' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              <Heart className="h-5 w-5" />
              <span>Browse Pets</span>
            </button>
            <button
              onClick={() => setCurrentView('matches')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                currentView === 'matches' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Sparkles className="h-5 w-5" />
              <span>AI Matches</span>
            </button>
            <button
              onClick={() => setCurrentView('profile')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                currentView === 'profile' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:text-green-600'
              }`}
            >
              <UserIcon className="h-5 w-5" />
              <span>Profile</span>
            </button>
            <button
              onClick={() => setIsEmergencyFormOpen(true)}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
            >
              <AlertTriangle className="h-5 w-5" />
              <span>Emergency</span>
            </button>
            <button
              onClick={() => handleOpenDonation()}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg text-purple-600 hover:bg-purple-50 transition-colors"
            >
              <Gift className="h-5 w-5" />
              <span>Donate</span>
            </button>
          </div>
        </div>
      </div>

      {renderCurrentView()}

      <SuccessStories stories={mockSuccessStories} />
      
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About PawHaven</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're a dedicated team of animal lovers committed to rescuing, rehabilitating, and rehoming stray animals. 
              Every pet deserves love, care, and a safe place to call home.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🐕</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Rescue</h3>
              <p className="text-gray-600">We rescue animals from streets, shelters, and dangerous situations.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💊</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Rehabilitate</h3>
              <p className="text-gray-600">We provide medical care, training, and love to help them heal.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Rehome</h3>
              <p className="text-gray-600">We carefully match pets with loving families for life.</p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
      
      <AnimalModal
        animal={selectedAnimal}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <AdoptionApplication
        animal={selectedAnimal!}
        isOpen={isApplicationOpen}
        onClose={() => setIsApplicationOpen(false)}
        onSubmit={handleSubmitApplication}
      />

      <EmergencyRescueForm
        isOpen={isEmergencyFormOpen}
        onClose={() => setIsEmergencyFormOpen(false)}
        onSubmit={handleEmergencySubmit}
      />

      <DonationModal
        animal={donationAnimal}
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        onDonate={handleDonate}
      />
    </div>
  );

  function renderHome() {
    return (
      <>
        <Hero />
        
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Friends</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Meet some of our most lovable companions who are looking for their forever homes.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredAnimals.map((animal) => (
                <AnimalCard
                  key={animal.id}
                  animal={animal}
                  onLearnMore={handleLearnMore}
                />
              ))}
            </div>
          </div>
        </section>
        
        <section id="adopt" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Find Your Perfect Match</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Browse all our available pets and find the one that steals your heart.
              </p>
            </div>
            
            <FilterBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              typeFilter={typeFilter}
              setTypeFilter={setTypeFilter}
              sizeFilter={sizeFilter}
              setSizeFilter={setSizeFilter}
              ageFilter={ageFilter}
              setAgeFilter={setAgeFilter}
            />
            
            {availableAnimals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {availableAnimals.map((animal) => (
                  <AnimalCard
                    key={animal.id}
                    animal={animal}
                    onLearnMore={handleLearnMore}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600">
                  No animals match your current filters. Try adjusting your search criteria.
                </p>
              </div>
            )}
          </div>
        </section>
      </>
    );
  }

  function renderAIMatches() {
    return (
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your AI-Powered Matches
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Based on your lifestyle and preferences, we've found these perfect companions for you.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topMatches.map((match) => {
              const animal = mockAnimals.find(a => a.id === match.animalId);
              if (!animal) return null;
              
              return (
                <AIMatchCard
                  key={animal.id}
                  animal={animal}
                  matchResult={match}
                  onViewDetails={handleLearnMore}
                  onStartChat={handleStartChat}
                />
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  function renderChat() {
    if (!currentChat) return null;
    
    const animal = mockAnimals.find(a => a.id === currentChat.animalId);
    const rescuer = mockRescuers.find(r => r.id === currentChat.rescuerId);
    
    if (!animal || !rescuer) return null;
    
    return (
      <section className="py-8 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <button
              onClick={() => setCurrentView('home')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Back to browsing
            </button>
          </div>
          
          <div className="h-[600px]">
            <ChatInterface
              animal={animal}
              rescuer={rescuer}
              messages={chatMessages}
              currentUserId={currentUser.id}
              onSendMessage={handleSendMessage}
              onSendApplication={handleSendApplication}
            />
          </div>
        </div>
      </section>
    );
  }
}

export default App;