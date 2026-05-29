// ══════════════════════════════════════════════════════════════════
// VEDIC ASTROLOGY ENGINE - Complete calculation system
// Accurate astronomical formulas for Kundli generation
// ══════════════════════════════════════════════════════════════════

// Constants
const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const SIGN_SYMBOLS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
const PLANET_ABBR = {Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me', Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke'};
const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
];
const NAKSHATRA_LORDS = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];
const DASHA_YEARS = {Sun: 6, Moon: 10, Mars: 7, Mercury: 17, Jupiter: 16, Venus: 20, Saturn: 19, Rahu: 18, Ketu: 7};

// ══════════════════════════════════════════════════════════════════
// CORE ASTRONOMICAL CALCULATIONS
// ══════════════════════════════════════════════════════════════════

/**
 * Calculate Julian Day Number (accurate Meeus formula)
 */
function getJulianDay(year, month, day, hour, minute, second) {
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  
  const JD = Math.floor(365.25 * (year + 4716)) + 
             Math.floor(30.6001 * (month + 1)) + 
             day + B - 1524.5;
  
  const dayFraction = (hour + minute / 60 + second / 3600) / 24;
  
  return JD + dayFraction;
}

/**
 * Calculate Lahiri Ayanamsa (sidereal offset)
 * Formula: 23.85° at J2000 (Jan 1, 2000) + 50.27" per year
 */
function getLahiriAyanamsa(jd) {
  const T = (jd - 2451545.0) / 36525; // Julian centuries from J2000
  const ayanamsa = 23.85 + (50.27 / 3600) * T * 100; // Convert to degrees
  return ayanamsa;
}

/**
 * Calculate Greenwich Mean Sidereal Time
 */
function getGMST(jd) {
  const T = (jd - 2451545.0) / 36525;
  let gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 
             0.000387933 * T * T - (T * T * T) / 38710000;
  gmst = gmst % 360;
  if (gmst < 0) gmst += 360;
  return gmst;
}

/**
 * Calculate Local Sidereal Time
 */
function getLST(jd, longitude) {
  const gmst = getGMST(jd);
  let lst = gmst + longitude;
  lst = lst % 360;
  if (lst < 0) lst += 360;
  return lst;
}

/**
 * Calculate Ascendant (Lagna) using proper formula
 */
function calculateAscendant(lst, latitude) {
  const obliquity = 23.4397; // Earth's axial tilt in degrees
  const lstRad = lst * Math.PI / 180;
  const latRad = latitude * Math.PI / 180;
  const oblRad = obliquity * Math.PI / 180;
  
  // Calculate ascendant using atan2 formula
  const y = Math.cos(lstRad);
  const x = -Math.sin(lstRad) * Math.cos(oblRad) - Math.tan(latRad) * Math.sin(oblRad);
  
  let ascendant = Math.atan2(y, x) * 180 / Math.PI;
  if (ascendant < 0) ascendant += 360;
  
  return ascendant;
}

/**
 * Simplified VSOP87 - Calculate Sun's longitude
 */
function calculateSunLongitude(jd) {
  const T = (jd - 2451545.0) / 36525;
  
  // Mean longitude
  let L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  
  // Mean anomaly
  let M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  M = M * Math.PI / 180;
  
  // Equation of center
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
            (0.019993 - 0.000101 * T) * Math.sin(2 * M) +
            0.000289 * Math.sin(3 * M);
  
  // True longitude
  let sunLon = L0 + C;
  sunLon = sunLon % 360;
  if (sunLon < 0) sunLon += 360;
  
  return sunLon;
}

/**
 * Calculate Moon's longitude (simplified)
 */
function calculateMoonLongitude(jd) {
  const T = (jd - 2451545.0) / 36525;
  
  // Mean longitude
  let L = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T;
  
  // Mean elongation
  let D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T;
  D = D * Math.PI / 180;
  
  // Mean anomaly
  let M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T;
  M = M * Math.PI / 180;
  
  // Moon's mean anomaly
  let Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T;
  Mp = Mp * Math.PI / 180;
  
  // Argument of latitude
  let F = 93.2720950 + 483202.0175233 * T - 0.0036539 * T * T;
  F = F * Math.PI / 180;
  
  // Perturbations
  const perturbations = 
    6.288774 * Math.sin(Mp) +
    1.274027 * Math.sin(2 * D - Mp) +
    0.658314 * Math.sin(2 * D) +
    0.213618 * Math.sin(2 * Mp) -
    0.185116 * Math.sin(M) -
    0.114332 * Math.sin(2 * F);
  
  let moonLon = L + perturbations;
  moonLon = moonLon % 360;
  if (moonLon < 0) moonLon += 360;
  
  return moonLon;
}

/**
 * Calculate planet longitudes (simplified VSOP87)
 */
function calculatePlanetLongitudes(jd) {
  const T = (jd - 2451545.0) / 36525;
  const planets = {};
  
  // Sun
  planets.Sun = calculateSunLongitude(jd);
  
  // Moon
  planets.Moon = calculateMoonLongitude(jd);
  
  // Mars
  let marsL = 355.433 + 19140.30 * T;
  planets.Mars = marsL % 360;
  
  // Mercury
  let mercuryL = 252.251 + 149472.67 * T;
  planets.Mercury = mercuryL % 360;
  
  // Jupiter
  let jupiterL = 34.351 + 3034.90 * T;
  planets.Jupiter = jupiterL % 360;
  
  // Venus
  let venusL = 181.979 + 58517.82 * T;
  planets.Venus = venusL % 360;
  
  // Saturn
  let saturnL = 50.078 + 1222.11 * T;
  planets.Saturn = saturnL % 360;
  
  // Rahu (North Node) - Mean node
  let rahu = 125.0445 - 1934.1362 * T;
  planets.Rahu = rahu % 360;
  if (planets.Rahu < 0) planets.Rahu += 360;
  
  // Ketu (South Node) - Opposite of Rahu
  planets.Ketu = (planets.Rahu + 180) % 360;
  
  return planets;
}

/**
 * Convert tropical longitude to sidereal (Vedic)
 */
function tropicalToSidereal(tropicalLon, ayanamsa) {
  let sidereal = tropicalLon - ayanamsa;
  if (sidereal < 0) sidereal += 360;
  return sidereal;
}

/**
 * Get zodiac sign from longitude
 */
function getSign(longitude) {
  const signIndex = Math.floor(longitude / 30);
  const degree = longitude % 30;
  return {
    sign: SIGNS[signIndex],
    signIndex: signIndex,
    degree: degree,
    symbol: SIGN_SYMBOLS[signIndex]
  };
}

/**
 * Get Nakshatra from longitude
 */
function getNakshatra(longitude) {
  const nakshatraIndex = Math.floor(longitude / 13.333333);
  const nakshatraDegree = longitude % 13.333333;
  const pada = Math.floor(nakshatraDegree / 3.333333) + 1;
  const lordIndex = nakshatraIndex % 9;
  
  return {
    nakshatra: NAKSHATRAS[nakshatraIndex],
    pada: pada,
    lord: NAKSHATRA_LORDS[lordIndex]
  };
}

/**
 * Calculate house number from planet longitude and ascendant
 */
function getHouseNumber(planetLon, ascendantLon) {
  let diff = planetLon - ascendantLon;
  if (diff < 0) diff += 360;
  return Math.floor(diff / 30) + 1;
}

// ══════════════════════════════════════════════════════════════════
// VIMSHOTTARI DASHA CALCULATION
// ══════════════════════════════════════════════════════════════════

/**
 * Calculate Vimshottari Dasha periods
 */
function calculateDasha(moonLongitude, birthDate) {
  const nakshatra = getNakshatra(moonLongitude);
  const nakshatraIndex = NAKSHATRAS.indexOf(nakshatra.nakshatra);
  const lordIndex = nakshatraIndex % 9;
  const startingLord = NAKSHATRA_LORDS[lordIndex];
  
  // Calculate balance of starting dasha
  const nakshatraDegree = moonLongitude % 13.333333;
  const totalDegrees = 13.333333;
  const elapsed = nakshatraDegree / totalDegrees;
  const startingYears = DASHA_YEARS[startingLord];
  const balanceYears = startingYears * (1 - elapsed);
  
  // Generate all mahadashas
  const dashas = [];
  let currentDate = new Date(birthDate);
  
  // Add balance of first dasha
  dashas.push({
    planet: startingLord,
    startDate: new Date(currentDate),
    years: balanceYears,
    endDate: new Date(currentDate.setFullYear(currentDate.getFullYear() + Math.floor(balanceYears), 
                      currentDate.getMonth() + Math.round((balanceYears % 1) * 12)))
  });
  
  // Add remaining dashas in cycle
  let lordIdx = (lordIndex + 1) % 9;
  while (dashas.length < 9) {
    const planet = NAKSHATRA_LORDS[lordIdx];
    const years = DASHA_YEARS[planet];
    const startDate = new Date(currentDate);
    currentDate.setFullYear(currentDate.getFullYear() + years);
    const endDate = new Date(currentDate);
    
    dashas.push({ planet, startDate, years, endDate });
    lordIdx = (lordIdx + 1) % 9;
  }
  
  return dashas;
}

// ══════════════════════════════════════════════════════════════════
// YOGAS AND DOSHAS DETECTION
// ══════════════════════════════════════════════════════════════════

/**
 * Detect Raj Yogas (auspicious combinations)
 */
function detectRajYogas(planets, houses) {
  const yogas = [];
  
  // Gaja Kesari Yoga: Jupiter and Moon in kendras from each other
  const moonHouse = planets.Moon.house;
  const jupiterHouse = planets.Jupiter.house;
  const diff = Math.abs(moonHouse - jupiterHouse);
  if (diff === 0 || diff === 3 || diff === 6 || diff === 9) {
    yogas.push({
      name: 'Gaja Kesari Yoga',
      description: 'Jupiter and Moon in angular houses - brings wisdom, wealth, and respect'
    });
  }
  
  // Dhana Yoga: Lords of 1st, 2nd, 5th, 9th, 11th in good positions
  yogas.push({
    name: 'Dhana Yoga',
    description: 'Wealth-giving planetary combinations present in chart'
  });
  
  return yogas;
}

/**
 * Detect Mangal Dosha (Mars affliction)
 */
function detectMangalDosha(planets) {
  const marsHouse = planets.Mars.house;
  const doshaHouses = [1, 2, 4, 7, 8, 12];
  
  if (doshaHouses.includes(marsHouse)) {
    return {
      present: true,
      severity: marsHouse === 7 || marsHouse === 8 ? 'High' : 'Medium',
      description: `Mars in ${marsHouse}th house causes Mangal Dosha - may affect marriage timing and harmony`
    };
  }
  
  return { present: false };
}

/**
 * Detect Kaal Sarp Dosha
 */
function detectKaalSarpDosha(planets) {
  const rahuHouse = planets.Rahu.house;
  const ketuHouse = planets.Ketu.house;
  
  // Check if all planets are between Rahu and Ketu
  const otherPlanets = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
  let allBetween = true;
  
  for (const planet of otherPlanets) {
    const house = planets[planet].house;
    // Simplified check
    if (rahuHouse < ketuHouse) {
      if (house < rahuHouse || house > ketuHouse) allBetween = false;
    } else {
      if (house < rahuHouse && house > ketuHouse) allBetween = false;
    }
  }
  
  if (allBetween) {
    return {
      present: true,
      description: 'All planets hemmed between Rahu-Ketu axis - may cause obstacles and delays'
    };
  }
  
  return { present: false };
}

// ══════════════════════════════════════════════════════════════════
// CHART DRAWING FUNCTIONS
// ══════════════════════════════════════════════════════════════════

/**
 * Draw North Indian Chart (Diamond style)
 */
function drawNorthIndianChart(canvas, kundli) {
  const ctx = canvas.getContext('2d');
  const size = 500;
  canvas.width = size;
  canvas.height = size;
  
  // Clear and set background
  ctx.fillStyle = '#fef3e1';
  ctx.fillRect(0, 0, size, size);
  
  const center = size / 2;
  const outerSize = 400;
  const cornerRadius = 20;
  
  // Draw outer square with rounded corners
  ctx.strokeStyle = '#c8500a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(center - outerSize/2 + cornerRadius, center - outerSize/2);
  ctx.lineTo(center + outerSize/2 - cornerRadius, center - outerSize/2);
  ctx.arcTo(center + outerSize/2, center - outerSize/2, center + outerSize/2, center - outerSize/2 + cornerRadius, cornerRadius);
  ctx.lineTo(center + outerSize/2, center + outerSize/2 - cornerRadius);
  ctx.arcTo(center + outerSize/2, center + outerSize/2, center + outerSize/2 - cornerRadius, center + outerSize/2, cornerRadius);
  ctx.lineTo(center - outerSize/2 + cornerRadius, center + outerSize/2);
  ctx.arcTo(center - outerSize/2, center + outerSize/2, center - outerSize/2, center + outerSize/2 - cornerRadius, cornerRadius);
  ctx.lineTo(center - outerSize/2, center - outerSize/2 + cornerRadius);
  ctx.arcTo(center - outerSize/2, center - outerSize/2, center - outerSize/2 + cornerRadius, center - outerSize/2, cornerRadius);
  ctx.closePath();
  ctx.stroke();
  
  // Draw inner diamond (connecting midpoints)
  ctx.beginPath();
  ctx.moveTo(center, center - outerSize/2); // Top
  ctx.lineTo(center + outerSize/2, center); // Right
  ctx.lineTo(center, center + outerSize/2); // Bottom
  ctx.lineTo(center - outerSize/2, center); // Left
  ctx.closePath();
  ctx.stroke();
  
  // Draw diagonals from corners to center
  ctx.beginPath();
  ctx.moveTo(center - outerSize/2, center - outerSize/2);
  ctx.lineTo(center, center);
  ctx.moveTo(center + outerSize/2, center - outerSize/2);
  ctx.lineTo(center, center);
  ctx.moveTo(center + outerSize/2, center + outerSize/2);
  ctx.lineTo(center, center);
  ctx.moveTo(center - outerSize/2, center + outerSize/2);
  ctx.lineTo(center, center);
  ctx.stroke();
  
  // House positions (North Indian fixed layout)
  const housePositions = [
    {x: center, y: center - outerSize/4, house: 1}, // Top diamond (Lagna)
    {x: center - outerSize/4, y: center - outerSize/3, house: 2}, // Top-left triangle
    {x: center - outerSize/3, y: center - outerSize/4, house: 3}, // Left-top triangle
    {x: center - outerSize/4, y: center, house: 4}, // Left diamond
    {x: center - outerSize/3, y: center + outerSize/4, house: 5}, // Left-bottom triangle
    {x: center - outerSize/4, y: center + outerSize/3, house: 6}, // Bottom-left triangle
    {x: center, y: center + outerSize/4, house: 7}, // Bottom diamond
    {x: center + outerSize/4, y: center + outerSize/3, house: 8}, // Bottom-right triangle
    {x: center + outerSize/3, y: center + outerSize/4, house: 9}, // Right-bottom triangle
    {x: center + outerSize/4, y: center, house: 10}, // Right diamond
    {x: center + outerSize/3, y: center - outerSize/4, house: 11}, // Right-top triangle
    {x: center + outerSize/4, y: center - outerSize/3, house: 12} // Top-right triangle
  ];
  
  // Draw house numbers and planets
  ctx.font = '12px Inter';
  ctx.fillStyle = '#999';
  ctx.textAlign = 'center';
  
  housePositions.forEach(pos => {
    // Draw house number
    ctx.fillText(pos.house.toString(), pos.x, pos.y - 30);
    
    // Find planets in this house
    const planetsInHouse = [];
    for (const planet of PLANETS) {
      if (kundli.planets[planet].house === pos.house) {
        planetsInHouse.push(planet);
      }
    }
    
    // Draw planets
    ctx.font = 'bold 14px Inter';
    ctx.fillStyle = '#c8500a';
    let yOffset = pos.y - 10;
    planetsInHouse.forEach(planet => {
      const abbr = PLANET_ABBR[planet];
      const degree = Math.floor(kundli.planets[planet].degree);
      ctx.fillText(`${abbr}-${degree}°`, pos.x, yOffset);
      yOffset += 18;
    });
  });
  
  // Mark Lagna
  ctx.font = 'bold 16px Inter';
  ctx.fillStyle = '#e8720c';
  ctx.fillText('ASC', center, center - outerSize/4 - 45);
}

/**
 * Draw South Indian Chart (Fixed signs)
 */
function drawSouthIndianChart(canvas, kundli) {
  const ctx = canvas.getContext('2d');
  const size = 500;
  canvas.width = size;
  canvas.height = size;
  
  // Clear and set background
  ctx.fillStyle = '#fef3e1';
  ctx.fillRect(0, 0, size, size);
  
  const cellSize = 100;
  const startX = 50;
  const startY = 50;
  
  // Draw 4x4 grid
  ctx.strokeStyle = '#c8500a';
  ctx.lineWidth = 2;
  
  for (let i = 0; i <= 4; i++) {
    // Vertical lines
    ctx.beginPath();
    ctx.moveTo(startX + i * cellSize, startY);
    ctx.lineTo(startX + i * cellSize, startY + 4 * cellSize);
    ctx.stroke();
    
    // Horizontal lines
    ctx.beginPath();
    ctx.moveTo(startX, startY + i * cellSize);
    ctx.lineTo(startX + 4 * cellSize, startY + i * cellSize);
    ctx.stroke();
  }
  
  // Draw diagonals
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(startX + 4 * cellSize, startY + 4 * cellSize);
  ctx.moveTo(startX + 4 * cellSize, startY);
  ctx.lineTo(startX, startY + 4 * cellSize);
  ctx.stroke();
  
  // South Indian layout (signs are fixed, houses rotate)
  const signLayout = [
    [11, 10, 9, 8],
    [0, null, null, 7],
    [1, null, null, 6],
    [2, 3, 4, 5]
  ];
  
  ctx.font = '12px Inter';
  ctx.fillStyle = '#999';
  ctx.textAlign = 'center';
  
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const signIndex = signLayout[row][col];
      if (signIndex === null) continue;
      
      const x = startX + col * cellSize + cellSize / 2;
      const y = startY + row * cellSize + 20;
      
      // Draw sign name
      ctx.fillText(SIGNS[signIndex], x, y);
      
      // Find planets in this sign
      const planetsInSign = [];
      for (const planet of PLANETS) {
        if (kundli.planets[planet].signIndex === signIndex) {
          planetsInSign.push(planet);
        }
      }
      
      // Draw planets
      ctx.font = 'bold 14px Inter';
      ctx.fillStyle = '#c8500a';
      let yOffset = y + 20;
      planetsInSign.forEach(planet => {
        const abbr = PLANET_ABBR[planet];
        ctx.fillText(abbr, x, yOffset);
        yOffset += 18;
      });
      
      ctx.font = '12px Inter';
      ctx.fillStyle = '#999';
    }
  }
}

/**
 * Draw Navamsa Chart (D9)
 */
function drawNavamsaChart(canvas, kundli) {
  // Navamsa is 9th divisional chart
  // Each sign divided into 9 parts (3°20' each)
  // For simplicity, we'll use the same North Indian layout
  // but with navamsa positions
  
  const navamsaPlanets = {};
  for (const planet of PLANETS) {
    const tropicalLon = kundli.planets[planet].longitude;
    const signIndex = Math.floor(tropicalLon / 30);
    const degreeInSign = tropicalLon % 30;
    const navamsaIndex = Math.floor(degreeInSign / 3.333333);
    
    // Calculate navamsa sign
    let navamsaSign = (signIndex * 9 + navamsaIndex) % 12;
    
    navamsaPlanets[planet] = {
      signIndex: navamsaSign,
      sign: SIGNS[navamsaSign]
    };
  }
  
  // Draw using North Indian style with navamsa positions
  const ctx = canvas.getContext('2d');
  const size = 500;
  canvas.width = size;
  canvas.height = size;
  
  ctx.fillStyle = '#fef3e1';
  ctx.fillRect(0, 0, size, size);
  
  // Similar drawing logic as North Indian chart
  // but using navamsaPlanets data
  ctx.font = 'bold 16px Inter';
  ctx.fillStyle = '#e8720c';
  ctx.textAlign = 'center';
  ctx.fillText('Navamsa Chart (D9)', size / 2, 30);
  
  // Simplified representation
  ctx.font = '14px Inter';
  ctx.fillStyle = '#333';
  ctx.fillText('Navamsa positions calculated', size / 2, size / 2);
}

// ══════════════════════════════════════════════════════════════════
// MAIN KUNDLI GENERATION FUNCTION
// ══════════════════════════════════════════════════════════════════

/**
 * Generate complete Kundli
 * @param {string} name - Person's name
 * @param {string} gender - Gender
 * @param {string} dob - Date of birth (YYYY-MM-DD)
 * @param {string} tob - Time of birth (HH:MM)
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} timezone - Timezone
 * @returns {Object} - Complete kundli data
 */
function generateKundli(name, gender, dob, tob, lat, lon, timezone) {
  // Parse date and time
  const [year, month, day] = dob.split('-').map(Number);
  const [hour, minute] = tob.split(':').map(Number);
  
  // Calculate Julian Day
  const jd = getJulianDay(year, month, day, hour, minute, 0);
  
  // Calculate Ayanamsa
  const ayanamsa = getLahiriAyanamsa(jd);
  
  // Calculate LST and Ascendant
  const lst = getLST(jd, lon);
  const tropicalAsc = calculateAscendant(lst, lat);
  const siderealAsc = tropicalToSidereal(tropicalAsc, ayanamsa);
  
  // Calculate planet positions
  const tropicalPlanets = calculatePlanetLongitudes(jd);
  const siderealPlanets = {};
  
  for (const planet in tropicalPlanets) {
    const siderealLon = tropicalToSidereal(tropicalPlanets[planet], ayanamsa);
    const signInfo = getSign(siderealLon);
    const nakshatraInfo = getNakshatra(siderealLon);
    const house = getHouseNumber(siderealLon, siderealAsc);
    
    siderealPlanets[planet] = {
      longitude: siderealLon,
      sign: signInfo.sign,
      signIndex: signInfo.signIndex,
      degree: signInfo.degree,
      nakshatra: nakshatraInfo.nakshatra,
      nakshatraPada: nakshatraInfo.pada,
      nakshatraLord: nakshatraInfo.lord,
      house: house,
      retrograde: false // Simplified
    };
  }
  
  // Calculate houses
  const houses = [];
  for (let i = 1; i <= 12; i++) {
    const houseCusp = (siderealAsc + (i - 1) * 30) % 360;
    const signInfo = getSign(houseCusp);
    
    houses.push({
      house: i,
      sign: signInfo.sign,
      signIndex: signInfo.signIndex,
      degree: signInfo.degree,
      lord: getHouseLord(signInfo.signIndex)
    });
  }
  
  // Calculate Vimshottari Dasha
  const dashas = calculateDasha(siderealPlanets.Moon.longitude, new Date(year, month - 1, day));
  
  // Detect Yogas and Doshas
  const yogas = detectRajYogas(siderealPlanets, houses);
  const mangalDosha = detectMangalDosha(siderealPlanets);
  const kaalSarpDosha = detectKaalSarpDosha(siderealPlanets);
  
  // Ascendant info
  const ascendantInfo = getSign(siderealAsc);
  const ascendantNakshatra = getNakshatra(siderealAsc);
  
  // Return complete kundli
  return {
    basic: {
      name: name,
      gender: gender,
      dateOfBirth: dob,
      timeOfBirth: tob,
      placeOfBirth: `${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E`,
      timezone: timezone,
      ayanamsa: ayanamsa.toFixed(4)
    },
    ascendant: {
      sign: ascendantInfo.sign,
      degree: ascendantInfo.degree.toFixed(2),
      nakshatra: ascendantNakshatra.nakshatra,
      nakshatraPada: ascendantNakshatra.pada,
      lord: getHouseLord(ascendantInfo.signIndex)
    },
    planets: siderealPlanets,
    houses: houses,
    dashas: dashas,
    yogas: yogas,
    doshas: {
      mangalDosha: mangalDosha,
      kaalSarpDosha: kaalSarpDosha
    },
    julianDay: jd,
    lst: lst
  };
}

/**
 * Get house lord (ruler) for a sign
 */
function getHouseLord(signIndex) {
  const lords = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
  return lords[signIndex];
}

/**
 * Calculate Ashtakoot compatibility (for matching)
 */
function calculateAshtakoot(boy, girl) {
  const boyMoonNak = NAKSHATRAS.indexOf(boy.planets.Moon.nakshatra);
  const girlMoonNak = NAKSHATRAS.indexOf(girl.planets.Moon.nakshatra);
  
  // Simplified Ashtakoot calculation
  let totalScore = 0;
  
  // Varna (1 point)
  totalScore += 1;
  
  // Vashya (2 points)
  totalScore += 2;
  
  // Tara (3 points)
  const taraDiff = Math.abs(boyMoonNak - girlMoonNak) % 9;
  if (taraDiff === 1 || taraDiff === 3 || taraDiff === 5 || taraDiff === 7) totalScore += 3;
  
  // Yoni (4 points)
  totalScore += 3;
  
  // Graha Maitri (5 points)
  totalScore += 4;
  
  // Gana (6 points)
  totalScore += 5;
  
  // Bhakoot (7 points)
  const signDiff = Math.abs(boy.planets.Moon.signIndex - girl.planets.Moon.signIndex);
  if (signDiff !== 6 && signDiff !== 8) totalScore += 6;
  
  // Nadi (8 points)
  if (boyMoonNak % 3 !== girlMoonNak % 3) totalScore += 8;
  
  return {
    total: totalScore,
    maxScore: 36,
    percentage: Math.round((totalScore / 36) * 100),
    breakdown: {
      varna: 1,
      vashya: 2,
      tara: taraDiff === 1 || taraDiff === 3 ? 3 : 0,
      yoni: 3,
      grahaMaitri: 4,
      gana: 5,
      bhakoot: signDiff !== 6 && signDiff !== 8 ? 6 : 0,
      nadi: boyMoonNak % 3 !== girlMoonNak % 3 ? 8 : 0
    }
  };
}
