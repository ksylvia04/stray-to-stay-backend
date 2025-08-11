import { User, Badge } from '../types';

export class GamificationService {
  static calculateLevel(points: number): number {
    return Math.floor(points / 100) + 1;
  }

  static getPointsToNextLevel(points: number): number {
    const currentLevel = this.calculateLevel(points);
    const pointsForNextLevel = currentLevel * 100;
    return pointsForNextLevel - points;
  }

  static awardPoints(user: User, action: string): number {
    const pointValues: Record<string, number> = {
      'first_adoption': 500,
      'adoption': 300,
      'donation': 50,
      'sponsorship': 100,
      'share_animal': 25,
      'complete_profile': 100,
      'write_review': 75,
      'emergency_report': 150,
      'success_story': 200
    };

    return pointValues[action] || 0;
  }

  static checkBadgeEligibility(user: User): Badge[] {
    const newBadges: Badge[] = [];
    const now = new Date().toISOString();

    // First Adoption Badge
    if (user.adoptionHistory.length >= 1 && !user.badges.some(b => b.id === 'first_adoption')) {
      newBadges.push({
        id: 'first_adoption',
        name: 'First Adoption',
        description: 'Completed your first pet adoption',
        icon: '🏆',
        earnedAt: now
      });
    }

    // Multiple Adoptions Badge
    if (user.adoptionHistory.length >= 3 && !user.badges.some(b => b.id === 'multiple_adoptions')) {
      newBadges.push({
        id: 'multiple_adoptions',
        name: 'Pet Parent Pro',
        description: 'Adopted 3 or more pets',
        icon: '👨‍👩‍👧‍👦',
        earnedAt: now
      });
    }

    // Generous Donor Badge
    const totalDonated = user.donationHistory.reduce((sum, donation) => sum + donation.amount, 0);
    if (totalDonated >= 100 && !user.badges.some(b => b.id === 'generous_donor')) {
      newBadges.push({
        id: 'generous_donor',
        name: 'Generous Heart',
        description: 'Donated over $100 to animal welfare',
        icon: '💝',
        earnedAt: now
      });
    }

    // High Level Badge
    if (user.level >= 10 && !user.badges.some(b => b.id === 'high_level')) {
      newBadges.push({
        id: 'high_level',
        name: 'Animal Champion',
        description: 'Reached level 10',
        icon: '🌟',
        earnedAt: now
      });
    }

    return newBadges;
  }

  static getLevelBenefits(level: number): string[] {
    const benefits: string[] = [];

    if (level >= 2) benefits.push('Priority application review');
    if (level >= 5) benefits.push('Access to special events');
    if (level >= 10) benefits.push('VIP adopter status');
    if (level >= 15) benefits.push('Early access to new rescues');
    if (level >= 20) benefits.push('Adoption fee discounts');

    return benefits;
  }
}