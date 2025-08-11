import { Animal } from '../types';

export const filterAnimals = (
  animals: Animal[],
  searchTerm: string,
  typeFilter: string,
  sizeFilter: string,
  ageFilter: string
): Animal[] => {
  return animals.filter((animal) => {
    const matchesSearch = animal.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !typeFilter || animal.type === typeFilter;
    const matchesSize = !sizeFilter || animal.size === sizeFilter;
    
    let matchesAge = true;
    if (ageFilter) {
      if (ageFilter === 'young' && animal.age > 2) matchesAge = false;
      if (ageFilter === 'adult' && (animal.age < 3 || animal.age > 6)) matchesAge = false;
      if (ageFilter === 'senior' && animal.age < 7) matchesAge = false;
    }
    
    return matchesSearch && matchesType && matchesSize && matchesAge;
  });
};