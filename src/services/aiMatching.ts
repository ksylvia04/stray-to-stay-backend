import { Animal, User, AIMatchResult } from '../types';

export class AIMatchingService {
  static calculateMatchScore(animal: Animal, user: User): AIMatchResult {
    let score = 0;
    const reasons: string[] = [];
    const concerns: string[] = [];

    // Animal type preference
    if (user.preferences.animalTypes.includes(animal.type)) {
      score += 25;
      reasons.push(`You're looking for a ${animal.type}`);
    }

    // Size compatibility
    if (user.preferences.sizePreference.includes(animal.size)) {
      score += 20;
      reasons.push(`${animal.name} is the ${animal.size} size you prefer`);
    }

    // Age compatibility
    if (animal.age >= user.preferences.ageRange.min && animal.age <= user.preferences.ageRange.max) {
      score += 15;
      reasons.push(`${animal.name}'s age (${animal.age}) fits your preference`);
    }

    // Living space compatibility
    if (user.lifestyle.livingSpace === 'apartment' && animal.size === 'large') {
      score -= 15;
      concerns.push('Large pets may need more space than an apartment provides');
    } else if (user.lifestyle.livingSpace === 'house' && animal.size === 'large') {
      score += 10;
      reasons.push('Your house provides good space for a larger pet');
    }

    // Activity level matching
    const activityDiff = Math.abs(animal.energyLevel - user.lifestyle.activityLevel);
    if (activityDiff <= 1) {
      score += 20;
      reasons.push('Your activity levels are well matched');
    } else if (activityDiff >= 3) {
      score -= 10;
      concerns.push('There may be an activity level mismatch');
    }

    // Children compatibility
    if (user.lifestyle.hasChildren && animal.goodWithKids) {
      score += 15;
      reasons.push(`${animal.name} is great with children`);
    } else if (user.lifestyle.hasChildren && !animal.goodWithKids) {
      score -= 20;
      concerns.push('This pet may not be suitable for homes with children');
    }

    // Other pets compatibility
    if (user.lifestyle.hasOtherPets && animal.goodWithPets) {
      score += 10;
      reasons.push(`${animal.name} gets along well with other pets`);
    } else if (user.lifestyle.hasOtherPets && !animal.goodWithPets) {
      score -= 15;
      concerns.push('This pet may not be compatible with your other pets');
    }

    // Experience level
    if (user.lifestyle.experienceLevel === 'beginner' && animal.personality.includes('Easy-going')) {
      score += 10;
      reasons.push('This pet is great for first-time owners');
    } else if (user.lifestyle.experienceLevel === 'expert' && animal.specialNeeds) {
      score += 15;
      reasons.push('Your experience makes you perfect for special needs pets');
    }

    // Budget compatibility
    if (animal.adoptionFee <= user.preferences.maxAdoptionFee) {
      score += 10;
      reasons.push('The adoption fee fits your budget');
    } else {
      score -= 10;
      concerns.push('The adoption fee exceeds your stated budget');
    }

    // Special needs compatibility
    if (animal.specialNeeds && !user.preferences.specialNeedsOk) {
      score -= 25;
      concerns.push('This pet has special needs that may require extra care');
    } else if (animal.specialNeeds && user.preferences.specialNeedsOk) {
      score += 20;
      reasons.push('You\'re open to special needs pets - thank you!');
    }

    // Ensure score is between 0 and 100
    score = Math.max(0, Math.min(100, score));

    return {
      animalId: animal.id,
      matchScore: score,
      reasons,
      concerns
    };
  }

  static getMatchedAnimals(animals: Animal[], user: User): AIMatchResult[] {
    return animals
      .filter(animal => !animal.isAdopted)
      .map(animal => this.calculateMatchScore(animal, user))
      .sort((a, b) => b.matchScore - a.matchScore);
  }

  static getMatchLevel(score: number): { level: string; color: string; description: string } {
    if (score >= 90) {
      return {
        level: 'Perfect Match',
        color: 'text-green-600',
        description: 'This pet is an excellent fit for your lifestyle!'
      };
    } else if (score >= 75) {
      return {
        level: 'Great Match',
        color: 'text-blue-600',
        description: 'This pet would be a wonderful addition to your family!'
      };
    } else if (score >= 60) {
      return {
        level: 'Good Match',
        color: 'text-yellow-600',
        description: 'This pet could work well with some considerations.'
      };
    } else {
      return {
        level: 'Consider Carefully',
        color: 'text-red-600',
        description: 'This pet may not be the best fit for your current situation.'
      };
    }
  }
}