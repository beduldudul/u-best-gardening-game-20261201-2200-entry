// Sunnybrook Garden — crop catalogue.
// Every crop is an original Sunnybrook variety: its own name, look, schedule
// and season. Growth is measured in watered days; a crop only grows on a day
// it ends moist, so water carries between days and choices matter.
var CROPS = {
  sproutbean: {
    id: 'sproutbean', name: 'Sproutbean', icon: '🫘', color: '#8ac926',
    seedPrice: 3, sellPrice: 6, growDays: 2, yield: 2,
    season: 'spring', unlockLevel: 1,
    blurb: 'Fast and friendly. Ready in 2 watered days.'
  },
  sunpetal: {
    id: 'sunpetal', name: 'Sunpetal', icon: '🌻', color: '#ffca3a',
    seedPrice: 5, sellPrice: 11, growDays: 3, yield: 1,
    season: 'summer', unlockLevel: 1,
    blurb: 'A tall golden flower that loves long sunny days.'
  },
  carrot: {
    id: 'carrot', name: 'Ember Carrot', icon: '🥕', color: '#ff7b00',
    seedPrice: 4, sellPrice: 9, growDays: 3, yield: 2,
    season: 'autumn', unlockLevel: 1,
    blurb: 'Sweetest when the air turns cool.'
  },
  tomato: {
    id: 'tomato', name: 'Ruby Tomato', icon: '🍅', color: '#e63946',
    seedPrice: 6, sellPrice: 14, growDays: 4, yield: 2,
    season: 'summer', unlockLevel: 2,
    blurb: 'A heavy cropper — worth the wait and the water.'
  },
  pumpkin: {
    id: 'pumpkin', name: 'Moon Pumpkin', icon: '🎃', color: '#f4842b',
    seedPrice: 10, sellPrice: 26, growDays: 5, yield: 1,
    season: 'autumn', unlockLevel: 3,
    blurb: 'Slow, thirsty, and the pride of the autumn show.'
  },
  moonmelon: {
    id: 'moonmelon', name: 'Moonmelon', icon: '🍈', color: '#80ed99',
    seedPrice: 14, sellPrice: 38, growDays: 6, yield: 1,
    season: 'winter', unlockLevel: 4,
    blurb: 'A rare winter melon. Plant little, earn much.'
  }
};

var CROP_ORDER = ['sproutbean', 'sunpetal', 'carrot', 'tomato', 'pumpkin', 'moonmelon'];

// Four seasons, ten days each. A crop planted in its favourite season
// yields one extra fruit at harvest.
var SEASONS = [
  { id: 'spring', name: 'Spring', icon: '🌸', days: 10, bonusCrop: 'sproutbean' },
  { id: 'summer', name: 'Summer', icon: '☀️', days: 10, bonusCrop: 'sunpetal' },
  { id: 'autumn', name: 'Autumn', icon: '🍂', days: 10, bonusCrop: 'carrot' },
  { id: 'winter', name: 'Winter', icon: '❄️', days: 10, bonusCrop: 'moonmelon' }
];

var WEATHERS = [
  { id: 'sunny', name: 'Sunny', icon: '☀️', text: 'Bright sun — beds dry out faster, water often!' },
  { id: 'cloudy', name: 'Cloudy', icon: '☁️', text: 'Soft light. A gentle day for young sprouts.' },
  { id: 'rain', name: 'Rainy', icon: '🌧️', text: 'Rain waters every bed for free today!' }
];

function cropById(id) { return CROPS[id]; }
function seasonByIndex(i) { return SEASONS[i % SEASONS.length]; }
function seasonBonusCrop(seasonId) {
  for (var i = 0; i < SEASONS.length; i++) {
    if (SEASONS[i].id === seasonId) return SEASONS[i].bonusCrop;
  }
  return null;
}
