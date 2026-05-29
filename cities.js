// ══════════════════════════════════════════════════════════════════
// CITIES DATABASE - Comprehensive city coordinates for astrology
// ══════════════════════════════════════════════════════════════════

const CITIES_DATABASE = [
  // INDIA - Major Cities
  {name: 'Mumbai', state: 'Maharashtra', country: 'India', lat: 19.0760, lon: 72.8777, timezone: 'Asia/Kolkata'},
  {name: 'Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090, timezone: 'Asia/Kolkata'},
  {name: 'Bangalore', state: 'Karnataka', country: 'India', lat: 12.9716, lon: 77.5946, timezone: 'Asia/Kolkata'},
  {name: 'Hyderabad', state: 'Telangana', country: 'India', lat: 17.3850, lon: 78.4867, timezone: 'Asia/Kolkata'},
  {name: 'Ahmedabad', state: 'Gujarat', country: 'India', lat: 23.0225, lon: 72.5714, timezone: 'Asia/Kolkata'},
  {name: 'Chennai', state: 'Tamil Nadu', country: 'India', lat: 13.0827, lon: 80.2707, timezone: 'Asia/Kolkata'},
  {name: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5726, lon: 88.3639, timezone: 'Asia/Kolkata'},
  {name: 'Pune', state: 'Maharashtra', country: 'India', lat: 18.5204, lon: 73.8567, timezone: 'Asia/Kolkata'},
  {name: 'Jaipur', state: 'Rajasthan', country: 'India', lat: 26.9124, lon: 75.7873, timezone: 'Asia/Kolkata'},
  {name: 'Surat', state: 'Gujarat', country: 'India', lat: 21.1702, lon: 72.8311, timezone: 'Asia/Kolkata'},
  {name: 'Lucknow', state: 'Uttar Pradesh', country: 'India', lat: 26.8467, lon: 80.9462, timezone: 'Asia/Kolkata'},
  {name: 'Kanpur', state: 'Uttar Pradesh', country: 'India', lat: 26.4499, lon: 80.3319, timezone: 'Asia/Kolkata'},
  {name: 'Nagpur', state: 'Maharashtra', country: 'India', lat: 21.1458, lon: 79.0882, timezone: 'Asia/Kolkata'},
  {name: 'Indore', state: 'Madhya Pradesh', country: 'India', lat: 22.7196, lon: 75.8577, timezone: 'Asia/Kolkata'},
  {name: 'Thane', state: 'Maharashtra', country: 'India', lat: 19.2183, lon: 72.9781, timezone: 'Asia/Kolkata'},
  {name: 'Bhopal', state: 'Madhya Pradesh', country: 'India', lat: 23.2599, lon: 77.4126, timezone: 'Asia/Kolkata'},
  {name: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', lat: 17.6869, lon: 83.2185, timezone: 'Asia/Kolkata'},
  {name: 'Pimpri-Chinchwad', state: 'Maharashtra', country: 'India', lat: 18.6298, lon: 73.7997, timezone: 'Asia/Kolkata'},
  {name: 'Patna', state: 'Bihar', country: 'India', lat: 25.5941, lon: 85.1376, timezone: 'Asia/Kolkata'},
  {name: 'Vadodara', state: 'Gujarat', country: 'India', lat: 22.3072, lon: 73.1812, timezone: 'Asia/Kolkata'},
  {name: 'Ghaziabad', state: 'Uttar Pradesh', country: 'India', lat: 28.6692, lon: 77.4538, timezone: 'Asia/Kolkata'},
  {name: 'Ludhiana', state: 'Punjab', country: 'India', lat: 30.9010, lon: 75.8573, timezone: 'Asia/Kolkata'},
  {name: 'Agra', state: 'Uttar Pradesh', country: 'India', lat: 27.1767, lon: 78.0081, timezone: 'Asia/Kolkata'},
  {name: 'Nashik', state: 'Maharashtra', country: 'India', lat: 19.9975, lon: 73.7898, timezone: 'Asia/Kolkata'},
  {name: 'Faridabad', state: 'Haryana', country: 'India', lat: 28.4089, lon: 77.3178, timezone: 'Asia/Kolkata'},
  {name: 'Meerut', state: 'Uttar Pradesh', country: 'India', lat: 28.9845, lon: 77.7064, timezone: 'Asia/Kolkata'},
  {name: 'Rajkot', state: 'Gujarat', country: 'India', lat: 22.3039, lon: 70.8022, timezone: 'Asia/Kolkata'},
  {name: 'Kalyan-Dombivali', state: 'Maharashtra', country: 'India', lat: 19.2403, lon: 73.1305, timezone: 'Asia/Kolkata'},
  {name: 'Vasai-Virar', state: 'Maharashtra', country: 'India', lat: 19.4612, lon: 72.7985, timezone: 'Asia/Kolkata'},
  {name: 'Varanasi', state: 'Uttar Pradesh', country: 'India', lat: 25.3176, lon: 82.9739, timezone: 'Asia/Kolkata'},
  {name: 'Srinagar', state: 'Jammu and Kashmir', country: 'India', lat: 34.0837, lon: 74.7973, timezone: 'Asia/Kolkata'},
  {name: 'Aurangabad', state: 'Maharashtra', country: 'India', lat: 19.8762, lon: 75.3433, timezone: 'Asia/Kolkata'},
  {name: 'Dhanbad', state: 'Jharkhand', country: 'India', lat: 23.7957, lon: 86.4304, timezone: 'Asia/Kolkata'},
  {name: 'Amritsar', state: 'Punjab', country: 'India', lat: 31.6340, lon: 74.8723, timezone: 'Asia/Kolkata'},
  {name: 'Navi Mumbai', state: 'Maharashtra', country: 'India', lat: 19.0330, lon: 73.0297, timezone: 'Asia/Kolkata'},
  {name: 'Allahabad', state: 'Uttar Pradesh', country: 'India', lat: 25.4358, lon: 81.8463, timezone: 'Asia/Kolkata'},
  {name: 'Ranchi', state: 'Jharkhand', country: 'India', lat: 23.3441, lon: 85.3096, timezone: 'Asia/Kolkata'},
  {name: 'Howrah', state: 'West Bengal', country: 'India', lat: 22.5958, lon: 88.2636, timezone: 'Asia/Kolkata'},
  {name: 'Coimbatore', state: 'Tamil Nadu', country: 'India', lat: 11.0168, lon: 76.9558, timezone: 'Asia/Kolkata'},
  {name: 'Jabalpur', state: 'Madhya Pradesh', country: 'India', lat: 23.1815, lon: 79.9864, timezone: 'Asia/Kolkata'},
  {name: 'Gwalior', state: 'Madhya Pradesh', country: 'India', lat: 26.2183, lon: 78.1828, timezone: 'Asia/Kolkata'},
  {name: 'Vijayawada', state: 'Andhra Pradesh', country: 'India', lat: 16.5062, lon: 80.6480, timezone: 'Asia/Kolkata'},
  {name: 'Jodhpur', state: 'Rajasthan', country: 'India', lat: 26.2389, lon: 73.0243, timezone: 'Asia/Kolkata'},
  {name: 'Madurai', state: 'Tamil Nadu', country: 'India', lat: 9.9252, lon: 78.1198, timezone: 'Asia/Kolkata'},
  {name: 'Raipur', state: 'Chhattisgarh', country: 'India', lat: 21.2514, lon: 81.6296, timezone: 'Asia/Kolkata'},
  {name: 'Kota', state: 'Rajasthan', country: 'India', lat: 25.2138, lon: 75.8648, timezone: 'Asia/Kolkata'},
  {name: 'Chandigarh', state: 'Chandigarh', country: 'India', lat: 30.7333, lon: 76.7794, timezone: 'Asia/Kolkata'},
  {name: 'Guwahati', state: 'Assam', country: 'India', lat: 26.1445, lon: 91.7362, timezone: 'Asia/Kolkata'},
  {name: 'Solapur', state: 'Maharashtra', country: 'India', lat: 17.6599, lon: 75.9064, timezone: 'Asia/Kolkata'},
  {name: 'Hubli-Dharwad', state: 'Karnataka', country: 'India', lat: 15.3647, lon: 75.1240, timezone: 'Asia/Kolkata'},
  {name: 'Mysore', state: 'Karnataka', country: 'India', lat: 12.2958, lon: 76.6394, timezone: 'Asia/Kolkata'},
  {name: 'Tiruchirappalli', state: 'Tamil Nadu', country: 'India', lat: 10.7905, lon: 78.7047, timezone: 'Asia/Kolkata'},
  {name: 'Bareilly', state: 'Uttar Pradesh', country: 'India', lat: 28.3670, lon: 79.4304, timezone: 'Asia/Kolkata'},
  {name: 'Aligarh', state: 'Uttar Pradesh', country: 'India', lat: 27.8974, lon: 78.0880, timezone: 'Asia/Kolkata'},
  {name: 'Tiruppur', state: 'Tamil Nadu', country: 'India', lat: 11.1085, lon: 77.3411, timezone: 'Asia/Kolkata'},
  {name: 'Moradabad', state: 'Uttar Pradesh', country: 'India', lat: 28.8389, lon: 78.7378, timezone: 'Asia/Kolkata'},
  {name: 'Jalandhar', state: 'Punjab', country: 'India', lat: 31.3260, lon: 75.5762, timezone: 'Asia/Kolkata'},
  {name: 'Bhubaneswar', state: 'Odisha', country: 'India', lat: 20.2961, lon: 85.8245, timezone: 'Asia/Kolkata'},
  {name: 'Salem', state: 'Tamil Nadu', country: 'India', lat: 11.6643, lon: 78.1460, timezone: 'Asia/Kolkata'},
  {name: 'Warangal', state: 'Telangana', country: 'India', lat: 17.9689, lon: 79.5941, timezone: 'Asia/Kolkata'},
  {name: 'Guntur', state: 'Andhra Pradesh', country: 'India', lat: 16.3067, lon: 80.4365, timezone: 'Asia/Kolkata'},
  {name: 'Bhiwandi', state: 'Maharashtra', country: 'India', lat: 19.2812, lon: 73.0482, timezone: 'Asia/Kolkata'},
  {name: 'Saharanpur', state: 'Uttar Pradesh', country: 'India', lat: 29.9680, lon: 77.5460, timezone: 'Asia/Kolkata'},
  {name: 'Gorakhpur', state: 'Uttar Pradesh', country: 'India', lat: 26.7606, lon: 83.3732, timezone: 'Asia/Kolkata'},
  {name: 'Bikaner', state: 'Rajasthan', country: 'India', lat: 28.0229, lon: 73.3119, timezone: 'Asia/Kolkata'},
  {name: 'Amravati', state: 'Maharashtra', country: 'India', lat: 20.9374, lon: 77.7796, timezone: 'Asia/Kolkata'},
  {name: 'Noida', state: 'Uttar Pradesh', country: 'India', lat: 28.5355, lon: 77.3910, timezone: 'Asia/Kolkata'},
  {name: 'Jamshedpur', state: 'Jharkhand', country: 'India', lat: 22.8046, lon: 86.2029, timezone: 'Asia/Kolkata'},
  {name: 'Bhilai', state: 'Chhattisgarh', country: 'India', lat: 21.2095, lon: 81.3784, timezone: 'Asia/Kolkata'},
  {name: 'Cuttack', state: 'Odisha', country: 'India', lat: 20.4625, lon: 85.8830, timezone: 'Asia/Kolkata'},
  {name: 'Firozabad', state: 'Uttar Pradesh', country: 'India', lat: 27.1591, lon: 78.3957, timezone: 'Asia/Kolkata'},
  {name: 'Kochi', state: 'Kerala', country: 'India', lat: 9.9312, lon: 76.2673, timezone: 'Asia/Kolkata'},
  {name: 'Bhavnagar', state: 'Gujarat', country: 'India', lat: 21.7645, lon: 72.1519, timezone: 'Asia/Kolkata'},
  {name: 'Dehradun', state: 'Uttarakhand', country: 'India', lat: 30.3165, lon: 78.0322, timezone: 'Asia/Kolkata'},
  {name: 'Durgapur', state: 'West Bengal', country: 'India', lat: 23.5204, lon: 87.3119, timezone: 'Asia/Kolkata'},
  {name: 'Asansol', state: 'West Bengal', country: 'India', lat: 23.6739, lon: 86.9524, timezone: 'Asia/Kolkata'},
  {name: 'Nanded', state: 'Maharashtra', country: 'India', lat: 19.1383, lon: 77.3210, timezone: 'Asia/Kolkata'},
  {name: 'Kolhapur', state: 'Maharashtra', country: 'India', lat: 16.7050, lon: 74.2433, timezone: 'Asia/Kolkata'},
  {name: 'Ajmer', state: 'Rajasthan', country: 'India', lat: 26.4499, lon: 74.6399, timezone: 'Asia/Kolkata'},
  {name: 'Gulbarga', state: 'Karnataka', country: 'India', lat: 17.3297, lon: 76.8343, timezone: 'Asia/Kolkata'},
  {name: 'Jamnagar', state: 'Gujarat', country: 'India', lat: 22.4707, lon: 70.0577, timezone: 'Asia/Kolkata'},
  {name: 'Ujjain', state: 'Madhya Pradesh', country: 'India', lat: 23.1765, lon: 75.7885, timezone: 'Asia/Kolkata'},
  {name: 'Loni', state: 'Uttar Pradesh', country: 'India', lat: 28.7520, lon: 77.2864, timezone: 'Asia/Kolkata'},
  {name: 'Siliguri', state: 'West Bengal', country: 'India', lat: 26.7271, lon: 88.3953, timezone: 'Asia/Kolkata'},
  {name: 'Jhansi', state: 'Uttar Pradesh', country: 'India', lat: 25.4484, lon: 78.5685, timezone: 'Asia/Kolkata'},
  {name: 'Ulhasnagar', state: 'Maharashtra', country: 'India', lat: 19.2183, lon: 73.1382, timezone: 'Asia/Kolkata'},
  {name: 'Jammu', state: 'Jammu and Kashmir', country: 'India', lat: 32.7266, lon: 74.8570, timezone: 'Asia/Kolkata'},
  {name: 'Mangalore', state: 'Karnataka', country: 'India', lat: 12.9141, lon: 74.8560, timezone: 'Asia/Kolkata'},
  {name: 'Erode', state: 'Tamil Nadu', country: 'India', lat: 11.3410, lon: 77.7172, timezone: 'Asia/Kolkata'},
  {name: 'Belgaum', state: 'Karnataka', country: 'India', lat: 15.8497, lon: 74.4977, timezone: 'Asia/Kolkata'},
  {name: 'Ambattur', state: 'Tamil Nadu', country: 'India', lat: 13.1143, lon: 80.1548, timezone: 'Asia/Kolkata'},
  {name: 'Tirunelveli', state: 'Tamil Nadu', country: 'India', lat: 8.7139, lon: 77.7567, timezone: 'Asia/Kolkata'},
  {name: 'Malegaon', state: 'Maharashtra', country: 'India', lat: 20.5579, lon: 74.5287, timezone: 'Asia/Kolkata'},
  {name: 'Gaya', state: 'Bihar', country: 'India', lat: 24.7955, lon: 85.0002, timezone: 'Asia/Kolkata'},
  {name: 'Thiruvananthapuram', state: 'Kerala', country: 'India', lat: 8.5241, lon: 76.9366, timezone: 'Asia/Kolkata'},
  {name: 'Davanagere', state: 'Karnataka', country: 'India', lat: 14.4644, lon: 75.9218, timezone: 'Asia/Kolkata'},
  {name: 'Kozhikode', state: 'Kerala', country: 'India', lat: 11.2588, lon: 75.7804, timezone: 'Asia/Kolkata'},
  {name: 'Akola', state: 'Maharashtra', country: 'India', lat: 20.7002, lon: 77.0082, timezone: 'Asia/Kolkata'},
  {name: 'Kurnool', state: 'Andhra Pradesh', country: 'India', lat: 15.8281, lon: 78.0373, timezone: 'Asia/Kolkata'},
  {name: 'Bokaro', state: 'Jharkhand', country: 'India', lat: 23.6693, lon: 86.1511, timezone: 'Asia/Kolkata'},

  // INTERNATIONAL CITIES
  {name: 'London', state: 'England', country: 'United Kingdom', lat: 51.5074, lon: -0.1278, timezone: 'Europe/London'},
  {name: 'New York', state: 'New York', country: 'USA', lat: 40.7128, lon: -74.0060, timezone: 'America/New_York'},
  {name: 'Los Angeles', state: 'California', country: 'USA', lat: 34.0522, lon: -118.2437, timezone: 'America/Los_Angeles'},
  {name: 'Chicago', state: 'Illinois', country: 'USA', lat: 41.8781, lon: -87.6298, timezone: 'America/Chicago'},
  {name: 'Houston', state: 'Texas', country: 'USA', lat: 29.7604, lon: -95.3698, timezone: 'America/Chicago'},
  {name: 'San Francisco', state: 'California', country: 'USA', lat: 37.7749, lon: -122.4194, timezone: 'America/Los_Angeles'},
  {name: 'Dubai', state: 'Dubai', country: 'UAE', lat: 25.2048, lon: 55.2708, timezone: 'Asia/Dubai'},
  {name: 'Singapore', state: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198, timezone: 'Asia/Singapore'},
  {name: 'Hong Kong', state: 'Hong Kong', country: 'China', lat: 22.3193, lon: 114.1694, timezone: 'Asia/Hong_Kong'},
  {name: 'Tokyo', state: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503, timezone: 'Asia/Tokyo'},
  {name: 'Sydney', state: 'New South Wales', country: 'Australia', lat: -33.8688, lon: 151.2093, timezone: 'Australia/Sydney'},
  {name: 'Melbourne', state: 'Victoria', country: 'Australia', lat: -37.8136, lon: 144.9631, timezone: 'Australia/Melbourne'},
  {name: 'Toronto', state: 'Ontario', country: 'Canada', lat: 43.6532, lon: -79.3832, timezone: 'America/Toronto'},
  {name: 'Vancouver', state: 'British Columbia', country: 'Canada', lat: 49.2827, lon: -123.1207, timezone: 'America/Vancouver'},
  {name: 'Paris', state: 'Île-de-France', country: 'France', lat: 48.8566, lon: 2.3522, timezone: 'Europe/Paris'},
  {name: 'Berlin', state: 'Berlin', country: 'Germany', lat: 52.5200, lon: 13.4050, timezone: 'Europe/Berlin'},
  {name: 'Amsterdam', state: 'North Holland', country: 'Netherlands', lat: 52.3676, lon: 4.9041, timezone: 'Europe/Amsterdam'},
  {name: 'Rome', state: 'Lazio', country: 'Italy', lat: 41.9028, lon: 12.4964, timezone: 'Europe/Rome'},
  {name: 'Madrid', state: 'Madrid', country: 'Spain', lat: 40.4168, lon: -3.7038, timezone: 'Europe/Madrid'},
  {name: 'Barcelona', state: 'Catalonia', country: 'Spain', lat: 41.3851, lon: 2.1734, timezone: 'Europe/Madrid'},
  {name: 'Moscow', state: 'Moscow', country: 'Russia', lat: 55.7558, lon: 37.6173, timezone: 'Europe/Moscow'},
  {name: 'Istanbul', state: 'Istanbul', country: 'Turkey', lat: 41.0082, lon: 28.9784, timezone: 'Europe/Istanbul'},
  {name: 'Bangkok', state: 'Bangkok', country: 'Thailand', lat: 13.7563, lon: 100.5018, timezone: 'Asia/Bangkok'},
  {name: 'Kuala Lumpur', state: 'Federal Territory', country: 'Malaysia', lat: 3.1390, lon: 101.6869, timezone: 'Asia/Kuala_Lumpur'},
  {name: 'Jakarta', state: 'Jakarta', country: 'Indonesia', lat: -6.2088, lon: 106.8456, timezone: 'Asia/Jakarta'},
  {name: 'Manila', state: 'Metro Manila', country: 'Philippines', lat: 14.5995, lon: 120.9842, timezone: 'Asia/Manila'},
  {name: 'Seoul', state: 'Seoul', country: 'South Korea', lat: 37.5665, lon: 126.9780, timezone: 'Asia/Seoul'},
  {name: 'Beijing', state: 'Beijing', country: 'China', lat: 39.9042, lon: 116.4074, timezone: 'Asia/Shanghai'},
  {name: 'Shanghai', state: 'Shanghai', country: 'China', lat: 31.2304, lon: 121.4737, timezone: 'Asia/Shanghai'},
  {name: 'Riyadh', state: 'Riyadh', country: 'Saudi Arabia', lat: 24.7136, lon: 46.6753, timezone: 'Asia/Riyadh'},
  {name: 'Doha', state: 'Doha', country: 'Qatar', lat: 25.2854, lon: 51.5310, timezone: 'Asia/Qatar'},
  {name: 'Abu Dhabi', state: 'Abu Dhabi', country: 'UAE', lat: 24.4539, lon: 54.3773, timezone: 'Asia/Dubai'},
  {name: 'Muscat', state: 'Muscat', country: 'Oman', lat: 23.5880, lon: 58.3829, timezone: 'Asia/Muscat'},
  {name: 'Kuwait City', state: 'Al Asimah', country: 'Kuwait', lat: 29.3759, lon: 47.9774, timezone: 'Asia/Kuwait'},
  {name: 'Tel Aviv', state: 'Tel Aviv', country: 'Israel', lat: 32.0853, lon: 34.7818, timezone: 'Asia/Jerusalem'},
  {name: 'Cairo', state: 'Cairo', country: 'Egypt', lat: 30.0444, lon: 31.2357, timezone: 'Africa/Cairo'},
  {name: 'Johannesburg', state: 'Gauteng', country: 'South Africa', lat: -26.2041, lon: 28.0473, timezone: 'Africa/Johannesburg'},
  {name: 'Cape Town', state: 'Western Cape', country: 'South Africa', lat: -33.9249, lon: 18.4241, timezone: 'Africa/Johannesburg'},
  {name: 'Nairobi', state: 'Nairobi', country: 'Kenya', lat: -1.2864, lon: 36.8172, timezone: 'Africa/Nairobi'},
  {name: 'Lagos', state: 'Lagos', country: 'Nigeria', lat: 6.5244, lon: 3.3792, timezone: 'Africa/Lagos'},
  {name: 'Buenos Aires', state: 'Buenos Aires', country: 'Argentina', lat: -34.6037, lon: -58.3816, timezone: 'America/Argentina/Buenos_Aires'},
  {name: 'São Paulo', state: 'São Paulo', country: 'Brazil', lat: -23.5505, lon: -46.6333, timezone: 'America/Sao_Paulo'},
  {name: 'Rio de Janeiro', state: 'Rio de Janeiro', country: 'Brazil', lat: -22.9068, lon: -43.1729, timezone: 'America/Sao_Paulo'},
  {name: 'Mexico City', state: 'Mexico City', country: 'Mexico', lat: 19.4326, lon: -99.1332, timezone: 'America/Mexico_City'},
  {name: 'Lima', state: 'Lima', country: 'Peru', lat: -12.0464, lon: -77.0428, timezone: 'America/Lima'},
  {name: 'Bogotá', state: 'Bogotá', country: 'Colombia', lat: 4.7110, lon: -74.0721, timezone: 'America/Bogota'},
  {name: 'Santiago', state: 'Santiago', country: 'Chile', lat: -33.4489, lon: -70.6693, timezone: 'America/Santiago'},
  {name: 'Karachi', state: 'Sindh', country: 'Pakistan', lat: 24.8607, lon: 67.0011, timezone: 'Asia/Karachi'},
  {name: 'Lahore', state: 'Punjab', country: 'Pakistan', lat: 31.5497, lon: 74.3436, timezone: 'Asia/Karachi'},
  {name: 'Islamabad', state: 'Islamabad', country: 'Pakistan', lat: 33.6844, lon: 73.0479, timezone: 'Asia/Karachi'},
];

// ══════════════════════════════════════════════════════════════════
// SEARCH FUNCTIONS
// ══════════════════════════════════════════════════════════════════

/**
 * Fuzzy search cities by name
 * @param {string} query - Search query
 * @returns {Array} - Top 5 matching cities
 */
function searchCities(query) {
  if (!query || query.length < 2) return [];
  
  const lowerQuery = query.toLowerCase();
  
  // Score each city based on match quality
  const scored = CITIES_DATABASE.map(city => {
    const cityName = city.name.toLowerCase();
    let score = 0;
    
    // Exact match
    if (cityName === lowerQuery) score = 1000;
    // Starts with query
    else if (cityName.startsWith(lowerQuery)) score = 500;
    // Contains query
    else if (cityName.includes(lowerQuery)) score = 100;
    // Fuzzy match (each matching character)
    else {
      let queryIndex = 0;
      for (let i = 0; i < cityName.length && queryIndex < lowerQuery.length; i++) {
        if (cityName[i] === lowerQuery[queryIndex]) {
          score += 10;
          queryIndex++;
        }
      }
      if (queryIndex < lowerQuery.length) score = 0; // Not all characters matched
    }
    
    return { city, score };
  });
  
  // Filter and sort by score
  return scored
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(item => item.city);
}

/**
 * Get city coordinates by exact name
 * @param {string} cityName - City name
 * @returns {Object|null} - City data or null
 */
function getCityCoords(cityName) {
  const city = CITIES_DATABASE.find(c => 
    c.name.toLowerCase() === cityName.toLowerCase()
  );
  
  if (!city) return null;
  
  return {
    lat: city.lat,
    lon: city.lon,
    timezone: city.timezone,
    fullName: `${city.name}, ${city.state}, ${city.country}`
  };
}

/**
 * Detect user location using browser geolocation API
 * @returns {Promise} - Resolves with {lat, lon, city}
 */
function detectUserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        
        // Find nearest city
        const nearestCity = findNearestCity(lat, lon);
        
        resolve({
          lat: lat,
          lon: lon,
          city: nearestCity ? nearestCity.name : 'Unknown',
          timezone: nearestCity ? nearestCity.timezone : 'UTC'
        });
      },
      error => {
        reject(new Error('Unable to retrieve your location'));
      }
    );
  });
}

/**
 * Find nearest city to given coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Object|null} - Nearest city
 */
function findNearestCity(lat, lon) {
  let nearest = null;
  let minDistance = Infinity;
  
  CITIES_DATABASE.forEach(city => {
    const distance = calculateDistance(lat, lon, city.lat, city.lon);
    if (distance < minDistance) {
      minDistance = distance;
      nearest = city;
    }
  });
  
  return nearest;
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 * @param {number} lat1 - Latitude 1
 * @param {number} lon1 - Longitude 1
 * @param {number} lat2 - Latitude 2
 * @param {number} lon2 - Longitude 2
 * @returns {number} - Distance in kilometers
 */
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
