// ══════════════════════════════════════════════════════════════════
// NUMEROLOGY ENGINE - Complete Chaldean & Pythagorean system
// ══════════════════════════════════════════════════════════════════

// Chaldean number system (most accurate for Vedic numerology)
const CHALDEAN = {
  a: 1, b: 2, c: 3, d: 4, e: 5, f: 8, g: 3, h: 5, i: 1,
  j: 1, k: 2, l: 3, m: 4, n: 5, o: 7, p: 8, q: 1, r: 2,
  s: 3, t: 4, u: 6, v: 6, w: 6, x: 5, y: 1, z: 7
};

// Number meanings and characteristics
const NUMBER_DATA = {
  1: {
    ruler: 'Sun',
    traits: 'Leadership, independence, ambition, innovation',
    strengths: 'Natural leader, confident, pioneering spirit, strong willpower',
    challenges: 'Can be dominating, stubborn, impatient, overly aggressive',
    luckyDays: ['Sunday'],
    luckyColors: ['Gold', 'Orange', 'Yellow'],
    luckyGems: ['Ruby', 'Red Garnet'],
    compatible: [1, 2, 3, 9],
    career: 'Leadership roles, entrepreneurship, politics, management, creative fields',
    careerTip: 'Excel in positions of authority and innovation',
    avoid: 'Avoid being too self-centered or domineering',
    love: 'Passionate and loyal, but need independence in relationships',
    health: 'Watch for heart issues, blood pressure, and stress-related problems',
    finance: 'Good earning potential through leadership and original ideas'
  },
  2: {
    ruler: 'Moon',
    traits: 'Sensitivity, cooperation, diplomacy, intuition',
    strengths: 'Diplomatic, cooperative, intuitive, gentle, artistic',
    challenges: 'Overly sensitive, indecisive, dependent, moody',
    luckyDays: ['Monday'],
    luckyColors: ['White', 'Cream', 'Light Green'],
    luckyGems: ['Pearl', 'Moonstone'],
    compatible: [1, 2, 7, 9],
    career: 'Counseling, diplomacy, arts, healing professions, hospitality',
    careerTip: 'Thrive in supportive and collaborative environments',
    avoid: 'Avoid being too passive or emotionally dependent',
    love: 'Romantic and caring, seek harmony and emotional connection',
    health: 'Prone to digestive issues, anxiety, and emotional imbalances',
    finance: 'Steady income through partnerships and service-oriented work'
  },
  3: {
    ruler: 'Jupiter',
    traits: 'Creativity, expression, optimism, social',
    strengths: 'Creative, expressive, optimistic, sociable, talented',
    challenges: 'Scattered energy, superficial, extravagant, gossipy',
    luckyDays: ['Thursday'],
    luckyColors: ['Yellow', 'Purple', 'Blue'],
    luckyGems: ['Yellow Sapphire', 'Topaz'],
    compatible: [1, 3, 5, 6, 9],
    career: 'Arts, entertainment, writing, teaching, public speaking',
    careerTip: 'Excel in creative and communicative professions',
    avoid: 'Avoid scattering energy and being overly extravagant',
    love: 'Fun-loving and expressive, enjoy social connections',
    health: 'Watch for liver issues, weight gain, and overindulgence',
    finance: 'Multiple income sources through creative talents'
  },
  4: {
    ruler: 'Rahu',
    traits: 'Stability, discipline, hard work, practicality',
    strengths: 'Disciplined, reliable, practical, organized, loyal',
    challenges: 'Rigid, stubborn, pessimistic, resistant to change',
    luckyDays: ['Saturday', 'Sunday'],
    luckyColors: ['Blue', 'Grey', 'Black'],
    luckyGems: ['Hessonite', 'Gomed'],
    compatible: [1, 4, 7, 8],
    career: 'Engineering, construction, accounting, administration',
    careerTip: 'Build solid foundations through systematic work',
    avoid: 'Avoid being too rigid or resistant to new ideas',
    love: 'Loyal and stable, but may struggle with emotional expression',
    health: 'Prone to joint problems, depression, and chronic ailments',
    finance: 'Steady accumulation through hard work and saving'
  },
  5: {
    ruler: 'Mercury',
    traits: 'Versatility, freedom, adventure, communication',
    strengths: 'Adaptable, curious, communicative, energetic, progressive',
    challenges: 'Restless, impulsive, inconsistent, scattered',
    luckyDays: ['Wednesday'],
    luckyColors: ['Green', 'Light Grey'],
    luckyGems: ['Emerald', 'Green Tourmaline'],
    compatible: [1, 3, 5, 6, 9],
    career: 'Sales, marketing, travel, media, technology, trading',
    careerTip: 'Thrive in dynamic and varied environments',
    avoid: 'Avoid being too restless or commitment-phobic',
    love: 'Need freedom and variety, enjoy intellectual connections',
    health: 'Watch for nervous system issues, anxiety, and respiratory problems',
    finance: 'Variable income through multiple ventures and speculation'
  },
  6: {
    ruler: 'Venus',
    traits: 'Harmony, responsibility, nurturing, beauty',
    strengths: 'Caring, responsible, artistic, harmonious, family-oriented',
    challenges: 'Overly responsible, interfering, anxious, perfectionist',
    luckyDays: ['Friday'],
    luckyColors: ['Pink', 'Blue', 'White'],
    luckyGems: ['Diamond', 'White Sapphire'],
    compatible: [3, 5, 6, 9],
    career: 'Healthcare, counseling, hospitality, arts, interior design',
    careerTip: 'Excel in nurturing and aesthetic professions',
    avoid: 'Avoid being overly controlling or self-sacrificing',
    love: 'Romantic and devoted, prioritize family and relationships',
    health: 'Prone to throat issues, kidney problems, and stress',
    finance: 'Good income through service and creative work'
  },
  7: {
    ruler: 'Ketu',
    traits: 'Spirituality, analysis, introspection, wisdom',
    strengths: 'Analytical, spiritual, intuitive, philosophical, perfectionist',
    challenges: 'Isolated, secretive, skeptical, aloof',
    luckyDays: ['Monday'],
    luckyColors: ['Purple', 'Violet', 'Sea Green'],
    luckyGems: ['Cat\'s Eye', 'Amethyst'],
    compatible: [2, 4, 7],
    career: 'Research, spirituality, psychology, investigation, technology',
    careerTip: 'Excel in analytical and introspective fields',
    avoid: 'Avoid isolation and excessive skepticism',
    love: 'Deep and spiritual connections, need understanding partners',
    health: 'Watch for mental stress, insomnia, and digestive issues',
    finance: 'Income through specialized knowledge and research'
  },
  8: {
    ruler: 'Saturn',
    traits: 'Ambition, authority, karma, material success',
    strengths: 'Ambitious, authoritative, disciplined, business-minded, resilient',
    challenges: 'Materialistic, controlling, workaholic, karmic challenges',
    luckyDays: ['Saturday'],
    luckyColors: ['Black', 'Dark Blue', 'Purple'],
    luckyGems: ['Blue Sapphire', 'Amethyst'],
    compatible: [1, 4, 8],
    career: 'Business, finance, real estate, law, politics',
    careerTip: 'Build empires through discipline and strategic thinking',
    avoid: 'Avoid being too materialistic or controlling',
    love: 'Serious and committed, but may prioritize career over relationships',
    health: 'Prone to bone issues, chronic diseases, and stress',
    finance: 'Great wealth potential through business and investments'
  },
  9: {
    ruler: 'Mars',
    traits: 'Compassion, idealism, completion, universal love',
    strengths: 'Compassionate, idealistic, generous, humanitarian, charismatic',
    challenges: 'Impulsive, aggressive, impatient, scattered',
    luckyDays: ['Tuesday'],
    luckyColors: ['Red', 'Crimson', 'Pink'],
    luckyGems: ['Red Coral', 'Carnelian'],
    compatible: [1, 2, 3, 5, 6, 9],
    career: 'Social work, healing, teaching, military, sports, activism',
    careerTip: 'Lead humanitarian causes and inspire others',
    avoid: 'Avoid being too impulsive or aggressive',
    love: 'Passionate and generous, but need to control temper',
    health: 'Watch for accidents, inflammation, and blood-related issues',
    finance: 'Income through service, leadership, and courage'
  }
};

// ══════════════════════════════════════════════════════════════════
// CALCULATION FUNCTIONS
// ══════════════════════════════════════════════════════════════════

/**
 * Reduce number to single digit (except master numbers 11, 22, 33)
 */
function reduceNumber(num) {
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    num = num.toString().split('').reduce((sum, digit) => sum + parseInt(digit), 0);
  }
  return num;
}

/**
 * Calculate Mulank (Birth Day Number)
 * The day you were born reduced to single digit
 */
function calcMulank(day) {
  return reduceNumber(day);
}

/**
 * Calculate Bhagyank (Destiny/Life Path Number)
 * Full birth date reduced to single digit
 */
function calcBhagyank(day, month, year) {
  const total = day + month + year;
  return reduceNumber(total);
}

/**
 * Calculate Name Number using Chaldean system
 */
function calcNameNumber(name) {
  const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
  let sum = 0;
  
  for (const char of cleanName) {
    sum += CHALDEAN[char] || 0;
  }
  
  return reduceNumber(sum);
}

/**
 * Calculate Soul Urge Number (vowels only)
 */
function calcSoulUrge(name) {
  const vowels = 'aeiou';
  const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
  let sum = 0;
  
  for (const char of cleanName) {
    if (vowels.includes(char)) {
      sum += CHALDEAN[char] || 0;
    }
  }
  
  return reduceNumber(sum);
}

/**
 * Calculate Personality Number (consonants only)
 */
function calcPersonality(name) {
  const vowels = 'aeiou';
  const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
  let sum = 0;
  
  for (const char of cleanName) {
    if (!vowels.includes(char)) {
      sum += CHALDEAN[char] || 0;
    }
  }
  
  return reduceNumber(sum);
}

/**
 * Calculate Kua Number (Feng Shui)
 * Based on birth year and gender
 */
function calcKuaNumber(year, gender) {
  const lastTwoDigits = year % 100;
  const sum = Math.floor(lastTwoDigits / 10) + (lastTwoDigits % 10);
  const reduced = reduceNumber(sum);
  
  if (gender === 'male') {
    let kua = 11 - reduced;
    if (kua > 9) kua = reduceNumber(kua);
    if (kua === 5) kua = 2; // Males: 5 becomes 2
    return kua;
  } else {
    let kua = 4 + reduced;
    if (kua > 9) kua = reduceNumber(kua);
    if (kua === 5) kua = 8; // Females: 5 becomes 8
    return kua;
  }
}

/**
 * Calculate Personal Year Number
 * Changes every birthday
 */
function calcPersonalYear(day, month, currentYear) {
  const total = day + month + currentYear;
  return reduceNumber(total);
}

/**
 * Calculate Life Path Number (same as Bhagyank)
 */
function calcLifePathNumber(day, month, year) {
  return calcBhagyank(day, month, year);
}

/**
 * Get detailed interpretation for a number
 */
function getNumberInterpretation(number) {
  // Handle master numbers
  if (number === 11) {
    return {
      ...NUMBER_DATA[2],
      masterNumber: true,
      masterTraits: 'Spiritual messenger, intuitive, inspirational, visionary'
    };
  }
  if (number === 22) {
    return {
      ...NUMBER_DATA[4],
      masterNumber: true,
      masterTraits: 'Master builder, practical visionary, manifests dreams into reality'
    };
  }
  if (number === 33) {
    return {
      ...NUMBER_DATA[6],
      masterNumber: true,
      masterTraits: 'Master teacher, compassionate healer, selfless service'
    };
  }
  
  return NUMBER_DATA[number] || NUMBER_DATA[1];
}

// ══════════════════════════════════════════════════════════════════
// MAIN NUMEROLOGY READING FUNCTION
// ══════════════════════════════════════════════════════════════════

/**
 * Generate complete numerology reading
 * @param {string} name - Full name
 * @param {string} gender - Gender (male/female/other)
 * @param {string} dob - Date of birth (YYYY-MM-DD)
 * @returns {Object} - Complete numerology reading
 */
function generateNumerologyReading(name, gender, dob) {
  // Parse date
  const [year, month, day] = dob.split('-').map(Number);
  const currentYear = new Date().getFullYear();
  
  // Calculate all numbers
  const mulank = calcMulank(day);
  const bhagyank = calcBhagyank(day, month, year);
  const nameNumber = calcNameNumber(name);
  const soulUrge = calcSoulUrge(name);
  const personality = calcPersonality(name);
  const kuaNumber = calcKuaNumber(year, gender);
  const personalYear = calcPersonalYear(day, month, currentYear);
  const lifePathNumber = calcLifePathNumber(day, month, year);
  
  // Get interpretations
  const mulankData = getNumberInterpretation(mulank);
  const bhagyankData = getNumberInterpretation(bhagyank);
  const nameData = getNumberInterpretation(nameNumber);
  const kuaData = getNumberInterpretation(kuaNumber);
  const personalYearData = getNumberInterpretation(personalYear);
  
  return {
    basic: {
      name: name,
      gender: gender,
      dateOfBirth: dob,
      currentYear: currentYear
    },
    numbers: {
      mulank: {
        number: mulank,
        name: 'Mulank (Birth Day Number)',
        description: 'Your core personality and natural talents',
        data: mulankData
      },
      bhagyank: {
        number: bhagyank,
        name: 'Bhagyank (Destiny Number)',
        description: 'Your life purpose and destiny path',
        data: bhagyankData
      },
      nameNumber: {
        number: nameNumber,
        name: 'Name Number',
        description: 'How others perceive you and your social identity',
        data: nameData
      },
      soulUrge: {
        number: soulUrge,
        name: 'Soul Urge Number',
        description: 'Your inner desires and motivations'
      },
      personality: {
        number: personality,
        name: 'Personality Number',
        description: 'Your outer personality and first impressions'
      },
      kuaNumber: {
        number: kuaNumber,
        name: 'Kua Number (Feng Shui)',
        description: 'Your personal energy direction and lucky directions',
        data: kuaData,
        luckyDirections: kuaNumber <= 4 || kuaNumber === 9 ? 
          ['North', 'South', 'East', 'Southeast'] : 
          ['West', 'Northwest', 'Southwest', 'Northeast']
      },
      personalYear: {
        number: personalYear,
        name: `Personal Year ${currentYear}`,
        description: 'The energy and themes for your current year',
        data: personalYearData,
        yearGuidance: getPersonalYearGuidance(personalYear)
      },
      lifePathNumber: {
        number: lifePathNumber,
        name: 'Life Path Number',
        description: 'Your overall life journey and lessons'
      }
    },
    compatibility: {
      romantic: mulankData.compatible,
      business: [mulank, bhagyank, nameNumber]
    },
    recommendations: {
      luckyDays: mulankData.luckyDays,
      luckyColors: mulankData.luckyColors,
      luckyGems: mulankData.luckyGems,
      careerFields: mulankData.career,
      healthFocus: mulankData.health,
      financialAdvice: mulankData.finance
    }
  };
}

/**
 * Get guidance for personal year
 */
function getPersonalYearGuidance(year) {
  const guidance = {
    1: 'New beginnings, take initiative, start fresh projects. Time for independence and leadership.',
    2: 'Focus on relationships, cooperation, and patience. Build partnerships and wait for right timing.',
    3: 'Express yourself creatively, socialize, and enjoy life. Time for communication and self-expression.',
    4: 'Build foundations, work hard, and organize. Focus on discipline, structure, and long-term goals.',
    5: 'Embrace change, travel, and new experiences. Time for freedom, adventure, and breaking routines.',
    6: 'Focus on family, home, and responsibilities. Time for nurturing, service, and domestic matters.',
    7: 'Introspection, spiritual growth, and learning. Time for rest, reflection, and inner development.',
    8: 'Material success, business growth, and recognition. Time for ambition, power, and financial gains.',
    9: 'Completion, letting go, and humanitarian service. Time to finish projects and prepare for new cycle.'
  };
  
  return guidance[year] || guidance[1];
}

/**
 * Calculate name compatibility between two people
 */
function calculateNameCompatibility(name1, name2) {
  const num1 = calcNameNumber(name1);
  const num2 = calcNameNumber(name2);
  
  const data1 = getNumberInterpretation(num1);
  const data2 = getNumberInterpretation(num2);
  
  // Check if numbers are compatible
  const compatible = data1.compatible.includes(num2);
  
  let score = 50; // Base score
  if (compatible) score += 30;
  if (num1 === num2) score += 20;
  if (Math.abs(num1 - num2) <= 2) score += 10;
  
  return {
    person1: { name: name1, number: num1 },
    person2: { name: name2, number: num2 },
    compatibilityScore: Math.min(score, 100),
    compatible: compatible,
    analysis: compatible ? 
      'Your numbers are naturally compatible and harmonious.' : 
      'Your numbers have different energies but can complement each other with understanding.'
  };
}
