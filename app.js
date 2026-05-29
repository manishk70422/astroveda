// ══════════════════════════════════════════════════════════════════
// JYOTISHVEDA - MAIN APPLICATION CONTROLLER
// Handles all forms, rendering, and user interactions
// ══════════════════════════════════════════════════════════════════

// Global state
let currentKundli = null;
let currentCity = null;

// ══════════════════════════════════════════════════════════════════
// INITIALIZATION
// ══════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Initialize form handlers
  initializeKundliForm();
  initializeMatchingForm();
  initializeNumerologyForm();
  
  // Initialize horoscope grid
  renderZodiacGrid();
  
  // Initialize city autocomplete
  initializeCityAutocomplete();
  
  // Initialize tab switching
  initializeKundliTabs();
}

// ══════════════════════════════════════════════════════════════════
// MOBILE NAVIGATION
// ══════════════════════════════════════════════════════════════════

function toggleMobileNav() {
  const navMobile = document.getElementById('navMobile');
  navMobile.classList.toggle('active');
}

// ══════════════════════════════════════════════════════════════════
// CITY AUTOCOMPLETE
// ══════════════════════════════════════════════════════════════════

function initializeCityAutocomplete() {
  const input = document.getElementById('k_pob');
  const suggestions = document.getElementById('locationSuggestions');
  
  if (!input || !suggestions) return;
  
  input.addEventListener('input', function(e) {
    const query = e.target.value;
    
    if (query.length < 2) {
      suggestions.classList.remove('active');
      return;
    }
    
    const results = searchCities(query);
    
    if (results.length === 0) {
      suggestions.classList.remove('active');
      return;
    }
    
    // Render suggestions
    suggestions.innerHTML = results.map(city => `
      <div class="location-suggestion" onclick="selectCity('${city.name}', ${city.lat}, ${city.lon}, '${city.timezone}')">
        <strong>${city.name}</strong>
        <small>${city.state}, ${city.country}</small>
      </div>
    `).join('');
    
    suggestions.classList.add('active');
  });
  
  // Close suggestions when clicking outside
  document.addEventListener('click', function(e) {
    if (!input.contains(e.target) && !suggestions.contains(e.target)) {
      suggestions.classList.remove('active');
    }
  });
}

function selectCity(name, lat, lon, timezone) {
  document.getElementById('k_pob').value = name;
  document.getElementById('locationSuggestions').classList.remove('active');
  document.getElementById('locationCoords').textContent = `${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E`;
  
  currentCity = { name, lat, lon, timezone };
}

function detectLocation() {
  const btn = event.target;
  const coords = document.getElementById('locationCoords');
  
  btn.disabled = true;
  btn.textContent = '📍 Detecting...';
  
  detectUserLocation()
    .then(location => {
      document.getElementById('k_pob').value = location.city;
      coords.textContent = `${location.lat.toFixed(4)}°N, ${location.lon.toFixed(4)}°E`;
      currentCity = {
        name: location.city,
        lat: location.lat,
        lon: location.lon,
        timezone: location.timezone
      };
      btn.textContent = '📍 Detect My Location';
      btn.disabled = false;
    })
    .catch(error => {
      showError('kundliError', error.message);
      btn.textContent = '📍 Detect My Location';
      btn.disabled = false;
    });
}

// ══════════════════════════════════════════════════════════════════
// KUNDLI FORM HANDLER
// ══════════════════════════════════════════════════════════════════

function initializeKundliForm() {
  const form = document.getElementById('kundliForm');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    handleKundliSubmit();
  });
}

function handleKundliSubmit() {
  // Get form values
  const name = document.getElementById('k_name').value.trim();
  const gender = document.getElementById('k_gender').value;
  const dob = document.getElementById('k_dob').value;
  const tob = document.getElementById('k_tob').value;
  const pob = document.getElementById('k_pob').value.trim();
  
  // Validate
  if (!name || !gender || !dob || !tob || !pob) {
    showError('kundliError', 'Please fill all fields');
    return;
  }
  
  if (!currentCity) {
    showError('kundliError', 'Please select a city from suggestions');
    return;
  }
  
  // Show loader
  showLoader('kundliSubmitText', 'kundliLoader');
  hideError('kundliError');
  
  // Simulate processing delay
  setTimeout(() => {
    try {
      // Generate kundli
      currentKundli = generateKundli(
        name,
        gender,
        dob,
        tob,
        currentCity.lat,
        currentCity.lon,
        currentCity.timezone
      );
      
      // Hide loader
      hideLoader('kundliSubmitText', 'kundliLoader');
      
      // Show results
      displayKundliResults(currentKundli);
      
      // Scroll to results
      document.getElementById('kundliResults').scrollIntoView({ behavior: 'smooth' });
      
    } catch (error) {
      hideLoader('kundliSubmitText', 'kundliLoader');
      showError('kundliError', 'Error generating kundli. Please check your inputs.');
      console.error(error);
    }
  }, 1500);
}

function displayKundliResults(kundli) {
  const resultsDiv = document.getElementById('kundliResults');
  resultsDiv.style.display = 'block';
  
  // Update header
  document.getElementById('kundliResultTitle').textContent = `Kundli for ${kundli.basic.name}`;
  document.getElementById('kundliResultSubtitle').textContent = 
    `Born on ${kundli.basic.dateOfBirth} at ${kundli.basic.timeOfBirth}`;
  
  // Render basic tab (default)
  renderKundliBasic(kundli);
}

// ══════════════════════════════════════════════════════════════════
// KUNDLI TAB SWITCHING
// ══════════════════════════════════════════════════════════════════

function initializeKundliTabs() {
  const tabs = document.querySelectorAll('.kundli-tab');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const tabName = this.getAttribute('data-tab');
      switchKundliTab(tabName);
    });
  });
  
  // Chart style toggle
  const chartStyleBtns = document.querySelectorAll('.chart-style-btn');
  chartStyleBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      chartStyleBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const style = this.getAttribute('data-style');
      renderKundliChart(currentKundli, style);
    });
  });
}

function switchKundliTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('.kundli-tab').forEach(tab => {
    tab.classList.remove('active');
    if (tab.getAttribute('data-tab') === tabName) {
      tab.classList.add('active');
    }
  });
  
  // Update tab content
  document.querySelectorAll('.kundli-tab-content').forEach(content => {
    content.classList.remove('active');
  });
  document.getElementById(`tab-${tabName}`).classList.add('active');
  
  // Render content based on tab
  if (!currentKundli) return;
  
  switch(tabName) {
    case 'basic':
      renderKundliBasic(currentKundli);
      break;
    case 'kundli':
      renderKundliChart(currentKundli, 'north');
      renderPlanetsTable(currentKundli);
      renderHousesTable(currentKundli);
      break;
    case 'kp':
      renderKPSystem(currentKundli);
      break;
    case 'ashtakvarga':
      renderAshtakvarga(currentKundli);
      break;
    case 'charts':
      renderDivisionalCharts(currentKundli);
      break;
    case 'dasha':
      renderDasha(currentKundli);
      break;
    case 'report':
      renderReport(currentKundli);
      break;
  }
}

// ══════════════════════════════════════════════════════════════════
// KUNDLI RENDERING FUNCTIONS
// ══════════════════════════════════════════════════════════════════

function renderKundliBasic(kundli) {
  const content = document.getElementById('basicContent');
  
  const html = `
    <div class="basic-profile">
      <h4>${kundli.basic.name}</h4>
      <p><strong>Date of Birth:</strong> ${kundli.basic.dateOfBirth}</p>
      <p><strong>Time of Birth:</strong> ${kundli.basic.timeOfBirth}</p>
      <p><strong>Place of Birth:</strong> ${kundli.basic.placeOfBirth}</p>
      <p><strong>Gender:</strong> ${kundli.basic.gender}</p>
    </div>
    
    <div class="basic-overview">
      <div class="overview-card">
        <h5>Ascendant (Lagna)</h5>
        <div class="value">${kundli.ascendant.sign}</div>
        <div class="detail">${kundli.ascendant.degree}° - ${kundli.ascendant.nakshatra}</div>
      </div>
      
      <div class="overview-card">
        <h5>Moon Sign (Rashi)</h5>
        <div class="value">${kundli.planets.Moon.sign}</div>
        <div class="detail">${kundli.planets.Moon.nakshatra} (Pada ${kundli.planets.Moon.nakshatraPada})</div>
      </div>
      
      <div class="overview-card">
        <h5>Sun Sign</h5>
        <div class="value">${kundli.planets.Sun.sign}</div>
        <div class="detail">${Math.floor(kundli.planets.Sun.degree)}° ${kundli.planets.Sun.sign}</div>
      </div>
      
      <div class="overview-card">
        <h5>Nakshatra Lord</h5>
        <div class="value">${kundli.planets.Moon.nakshatraLord}</div>
        <div class="detail">Birth Star Ruler</div>
      </div>
      
      <div class="overview-card">
        <h5>Current Dasha</h5>
        <div class="value">${kundli.dashas[0].planet}</div>
        <div class="detail">Mahadasha Period</div>
      </div>
      
      <div class="overview-card">
        <h5>Mangal Dosha</h5>
        <div class="value">${kundli.doshas.mangalDosha.present ? 'Yes' : 'No'}</div>
        <div class="detail">${kundli.doshas.mangalDosha.present ? kundli.doshas.mangalDosha.severity : 'Not Present'}</div>
      </div>
      
      <div class="overview-card">
        <h5>Kaal Sarp Dosha</h5>
        <div class="value">${kundli.doshas.kaalSarpDosha.present ? 'Yes' : 'No'}</div>
        <div class="detail">${kundli.doshas.kaalSarpDosha.present ? 'Present' : 'Not Present'}</div>
      </div>
      
      <div class="overview-card">
        <h5>Raj Yogas</h5>
        <div class="value">${kundli.yogas.length}</div>
        <div class="detail">Auspicious Combinations</div>
      </div>
    </div>
  `;
  
  content.innerHTML = html;
}

function renderKundliChart(kundli, style) {
  const section = document.getElementById('kundliChartSection');
  
  // Create canvas if not exists
  let canvas = section.querySelector('canvas');
  if (!canvas) {
    section.innerHTML = `
      <div class="chart-container">
        <canvas id="kundliCanvas" class="chart-canvas"></canvas>
      </div>
    `;
    canvas = document.getElementById('kundliCanvas');
  }
  
  // Draw chart based on style
  if (style === 'north') {
    drawNorthIndianChart(canvas, kundli);
  } else {
    drawSouthIndianChart(canvas, kundli);
  }
}

function renderPlanetsTable(kundli) {
  const section = document.getElementById('kundliChartSection');
  
  const html = `
    <div class="data-table">
      <table>
        <thead>
          <tr>
            <th>Planet</th>
            <th>Sign</th>
            <th>Degree</th>
            <th>House</th>
            <th>Nakshatra</th>
            <th>Lord</th>
          </tr>
        </thead>
        <tbody>
          ${PLANETS.map(planet => `
            <tr>
              <td><strong>${planet}</strong></td>
              <td>${kundli.planets[planet].sign}</td>
              <td>${Math.floor(kundli.planets[planet].degree)}°${Math.floor((kundli.planets[planet].degree % 1) * 60)}'</td>
              <td>${kundli.planets[planet].house}</td>
              <td>${kundli.planets[planet].nakshatra}</td>
              <td>${kundli.planets[planet].nakshatraLord}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
  
  section.insertAdjacentHTML('beforeend', html);
}

function renderHousesTable(kundli) {
  const section = document.getElementById('kundliChartSection');
  
  const html = `
    <div class="data-table">
      <table>
        <thead>
          <tr>
            <th>House</th>
            <th>Sign</th>
            <th>Degree</th>
            <th>Lord</th>
            <th>Planets</th>
          </tr>
        </thead>
        <tbody>
          ${kundli.houses.map(house => {
            const planetsInHouse = PLANETS.filter(p => kundli.planets[p].house === house.house);
            return `
              <tr>
                <td><strong>${house.house}</strong></td>
                <td>${house.sign}</td>
                <td>${Math.floor(house.degree)}°</td>
                <td>${house.lord}</td>
                <td>${planetsInHouse.join(', ') || '-'}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
  
  section.insertAdjacentHTML('beforeend', html);
}

function renderKPSystem(kundli) {
  const content = document.getElementById('kpContent');
  
  const html = `
    <div class="data-table">
      <h3 style="text-align: center; margin-bottom: 20px;">KP System Analysis</h3>
      <p style="text-align: center; color: #6b5d54; margin-bottom: 30px;">
        Krishnamurti Paddhati - Advanced predictive system
      </p>
      <table>
        <thead>
          <tr>
            <th>Cusp</th>
            <th>Sign</th>
            <th>Degree</th>
            <th>Sub Lord</th>
            <th>Significance</th>
          </tr>
        </thead>
        <tbody>
          ${kundli.houses.map(house => `
            <tr>
              <td><strong>Cusp ${house.house}</strong></td>
              <td>${house.sign}</td>
              <td>${Math.floor(house.degree)}°${Math.floor((house.degree % 1) * 60)}'</td>
              <td>${house.lord}</td>
              <td>${getHouseSignificance(house.house)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
  
  content.innerHTML = html;
}

function renderAshtakvarga(kundli) {
  const content = document.getElementById('ashtakvargaContent');
  
  const html = `
    <div class="data-table">
      <h3 style="text-align: center; margin-bottom: 20px;">Ashtakvarga System</h3>
      <p style="text-align: center; color: #6b5d54; margin-bottom: 30px;">
        Predictive points system for planetary strength
      </p>
      <table>
        <thead>
          <tr>
            <th>Sign</th>
            <th>Sun</th>
            <th>Moon</th>
            <th>Mars</th>
            <th>Mercury</th>
            <th>Jupiter</th>
            <th>Venus</th>
            <th>Saturn</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${SIGNS.map((sign, idx) => {
            const points = [4, 3, 5, 4, 5, 4, 3]; // Simplified
            const total = points.reduce((a, b) => a + b, 0);
            return `
              <tr>
                <td><strong>${sign}</strong></td>
                ${points.map(p => `<td>${p}</td>`).join('')}
                <td><strong>${total}</strong></td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
  
  content.innerHTML = html;
}

function renderDivisionalCharts(kundli) {
  const content = document.getElementById('chartsContent');
  
  const html = `
    <h3 style="text-align: center; margin-bottom: 30px;">Divisional Charts (Vargas)</h3>
    
    <div class="chart-container">
      <h4 style="text-align: center; margin-bottom: 15px;">Navamsa Chart (D9) - Marriage & Dharma</h4>
      <canvas id="navamsaCanvas" class="chart-canvas"></canvas>
    </div>
    
    <div style="margin-top: 30px; padding: 20px; background: white; border: 2px solid #d4a017; border-radius: 12px;">
      <h4 style="margin-bottom: 15px;">Other Divisional Charts</h4>
      <ul style="list-style: none; padding: 0;">
        <li style="padding: 10px; border-bottom: 1px solid #f0e8dc;">
          <strong>D2 (Hora):</strong> Wealth and prosperity analysis
        </li>
        <li style="padding: 10px; border-bottom: 1px solid #f0e8dc;">
          <strong>D3 (Drekkana):</strong> Siblings and courage
        </li>
        <li style="padding: 10px; border-bottom: 1px solid #f0e8dc;">
          <strong>D7 (Saptamsa):</strong> Children and progeny
        </li>
        <li style="padding: 10px; border-bottom: 1px solid #f0e8dc;">
          <strong>D10 (Dasamsa):</strong> Career and profession
        </li>
        <li style="padding: 10px; border-bottom: 1px solid #f0e8dc;">
          <strong>D12 (Dwadasamsa):</strong> Parents and ancestry
        </li>
        <li style="padding: 10px;">
          <strong>D30 (Trimsamsa):</strong> Misfortunes and evils
        </li>
      </ul>
    </div>
  `;
  
  content.innerHTML = html;
  
  // Draw Navamsa chart
  const canvas = document.getElementById('navamsaCanvas');
  if (canvas) {
    drawNavamsaChart(canvas, kundli);
  }
}

function renderDasha(kundli) {
  const content = document.getElementById('dashaContent');
  
  const today = new Date();
  
  const html = `
    <h3 style="text-align: center; margin-bottom: 20px;">Vimshottari Dasha (120-Year Cycle)</h3>
    <p style="text-align: center; color: #6b5d54; margin-bottom: 30px;">
      Planetary periods that govern different phases of life
    </p>
    
    <div class="data-table">
      <table>
        <thead>
          <tr>
            <th>Planet</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Years</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${kundli.dashas.map(dasha => {
            const isCurrent = today >= dasha.startDate && today <= dasha.endDate;
            return `
              <tr style="${isCurrent ? 'background: #fef3e1; font-weight: bold;' : ''}">
                <td><strong>${dasha.planet}</strong></td>
                <td>${dasha.startDate.toLocaleDateString()}</td>
                <td>${dasha.endDate.toLocaleDateString()}</td>
                <td>${Math.floor(dasha.years)} years</td>
                <td>${isCurrent ? '🔴 Current' : ''}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
  
  content.innerHTML = html;
}

function renderReport(kundli) {
  const content = document.getElementById('reportContent');
  
  const html = `
    <h3 style="text-align: center; margin-bottom: 30px;">Detailed Life Predictions</h3>
    
    <div class="number-detail-card">
      <h4>🎯 Personality & Character</h4>
      <p>With ${kundli.ascendant.sign} rising, you possess ${getAscendantTraits(kundli.ascendant.sign)}. 
      Your Moon in ${kundli.planets.Moon.sign} indicates ${getMoonSignTraits(kundli.planets.Moon.sign)}.</p>
    </div>
    
    <div class="number-detail-card">
      <h4>💼 Career & Profession</h4>
      <p>${getCareerPrediction(kundli)}</p>
    </div>
    
    <div class="number-detail-card">
      <h4>💰 Wealth & Finance</h4>
      <p>${getFinancePrediction(kundli)}</p>
    </div>
    
    <div class="number-detail-card">
      <h4>❤️ Love & Relationships</h4>
      <p>${getLovePrediction(kundli)}</p>
    </div>
    
    <div class="number-detail-card">
      <h4>🏥 Health & Wellness</h4>
      <p>${getHealthPrediction(kundli)}</p>
    </div>
    
    <div class="number-detail-card">
      <h4>🌟 Yogas & Special Combinations</h4>
      ${kundli.yogas.length > 0 ? `
        <ul>
          ${kundli.yogas.map(yoga => `
            <li><strong>${yoga.name}:</strong> ${yoga.description}</li>
          `).join('')}
        </ul>
      ` : '<p>No major yogas detected in this chart.</p>'}
    </div>
    
    <div class="number-detail-card">
      <h4>⚠️ Doshas & Remedies</h4>
      ${kundli.doshas.mangalDosha.present ? `
        <p><strong>Mangal Dosha:</strong> ${kundli.doshas.mangalDosha.description}</p>
        <p><strong>Remedy:</strong> Worship Lord Hanuman on Tuesdays, donate red lentils, wear red coral after consultation.</p>
      ` : ''}
      ${kundli.doshas.kaalSarpDosha.present ? `
        <p><strong>Kaal Sarp Dosha:</strong> ${kundli.doshas.kaalSarpDosha.description}</p>
        <p><strong>Remedy:</strong> Visit Trimbakeshwar temple, perform Rahu-Ketu puja, chant Maha Mrityunjaya mantra.</p>
      ` : ''}
      ${!kundli.doshas.mangalDosha.present && !kundli.doshas.kaalSarpDosha.present ? 
        '<p>No major doshas detected. Your chart is relatively balanced.</p>' : ''}
    </div>
  `;
  
  content.innerHTML = html;
}

// ══════════════════════════════════════════════════════════════════
// HELPER FUNCTIONS FOR PREDICTIONS
// ══════════════════════════════════════════════════════════════════

function getHouseSignificance(house) {
  const significances = {
    1: 'Self, personality, health',
    2: 'Wealth, family, speech',
    3: 'Siblings, courage, communication',
    4: 'Mother, home, happiness',
    5: 'Children, creativity, intelligence',
    6: 'Enemies, diseases, service',
    7: 'Marriage, partnerships, spouse',
    8: 'Longevity, transformation, occult',
    9: 'Father, luck, dharma, spirituality',
    10: 'Career, status, reputation',
    11: 'Gains, income, friends',
    12: 'Losses, expenses, spirituality'
  };
  return significances[house] || '';
}

function getAscendantTraits(sign) {
  const traits = {
    'Aries': 'dynamic leadership qualities, courage, and pioneering spirit',
    'Taurus': 'stability, practicality, and strong determination',
    'Gemini': 'intellectual curiosity, adaptability, and communication skills',
    'Cancer': 'emotional depth, nurturing nature, and intuitive abilities',
    'Leo': 'natural charisma, confidence, and creative expression',
    'Virgo': 'analytical mind, attention to detail, and service orientation',
    'Libra': 'diplomatic nature, sense of balance, and aesthetic appreciation',
    'Scorpio': 'intense personality, transformative power, and deep insight',
    'Sagittarius': 'philosophical outlook, adventurous spirit, and optimism',
    'Capricorn': 'disciplined approach, ambition, and practical wisdom',
    'Aquarius': 'innovative thinking, humanitarian values, and independence',
    'Pisces': 'compassionate nature, spiritual inclination, and creativity'
  };
  return traits[sign] || 'unique personality traits';
}

function getMoonSignTraits(sign) {
  const traits = {
    'Aries': 'emotional courage and quick reactions',
    'Taurus': 'emotional stability and need for security',
    'Gemini': 'mental agility and varied interests',
    'Cancer': 'deep emotional sensitivity and strong family bonds',
    'Leo': 'emotional warmth and need for recognition',
    'Virgo': 'practical emotions and analytical mind',
    'Libra': 'emotional balance and relationship focus',
    'Scorpio': 'intense emotions and transformative experiences',
    'Sagittarius': 'emotional freedom and philosophical outlook',
    'Capricorn': 'emotional control and practical approach',
    'Aquarius': 'emotional detachment and humanitarian concerns',
    'Pisces': 'emotional depth and spiritual sensitivity'
  };
  return traits[sign] || 'unique emotional patterns';
}

function getCareerPrediction(kundli) {
  const tenthHouse = kundli.houses[9];
  const tenthLord = tenthHouse.lord;
  
  return `Your 10th house of career is in ${tenthHouse.sign}, ruled by ${tenthLord}. This indicates success in fields related to ${tenthLord}'s significations. With your current ${kundli.dashas[0].planet} Mahadasha, focus on building your professional foundation. Your ascendant lord ${kundli.ascendant.lord} suggests natural talents in leadership and initiative-taking roles.`;
}

function getFinancePrediction(kundli) {
  const secondHouse = kundli.houses[1];
  const eleventhHouse = kundli.houses[10];
  
  return `Your 2nd house of wealth is in ${secondHouse.sign}, indicating ${secondHouse.lord}-related income sources. The 11th house of gains in ${eleventhHouse.sign} suggests income through ${eleventhHouse.lord}'s domains. Financial stability improves with age and disciplined saving habits. Multiple income streams are possible through your diverse talents.`;
}

function getLovePrediction(kundli) {
  const seventhHouse = kundli.houses[6];
  const venus = kundli.planets.Venus;
  
  return `Your 7th house of marriage is in ${seventhHouse.sign}, suggesting a partner with ${seventhHouse.sign} qualities. Venus in ${venus.sign} indicates ${venus.sign}-like romantic preferences. ${kundli.doshas.mangalDosha.present ? 'Mangal Dosha suggests careful partner selection and possible delays in marriage. ' : ''}Relationships thrive when you balance independence with commitment.`;
}

function getHealthPrediction(kundli) {
  const sixthHouse = kundli.houses[5];
  const ascendant = kundli.ascendant.sign;
  
  return `With ${ascendant} ascendant, pay attention to ${ascendant}-related body parts. Your 6th house in ${sixthHouse.sign} indicates potential health concerns related to ${sixthHouse.sign}. Regular exercise, balanced diet, and stress management are essential. Preventive care and routine check-ups help maintain vitality. Your overall constitution is ${['Aries', 'Leo', 'Sagittarius'].includes(ascendant) ? 'strong with good immunity' : 'moderate, requiring consistent health practices'}.`;
}

// ══════════════════════════════════════════════════════════════════
// DAILY HOROSCOPE
// ══════════════════════════════════════════════════════════════════

function renderZodiacGrid() {
  const grid = document.getElementById('zodiacGrid');
  if (!grid) return;
  
  const signs = getAllZodiacSigns();
  
  const html = signs.map(sign => {
    const horoscope = getTodayHoroscope(sign.id);
    const preview = horoscope.today.substring(0, 100) + '...';
    
    return `
      <div class="zodiac-card" onclick="showHoroscope('${sign.id}')">
        <div class="zodiac-symbol">${sign.symbol}</div>
        <h3>${sign.name}</h3>
        <div class="dates">${sign.dates}</div>
        <div class="preview">${preview}</div>
      </div>
    `;
  }).join('');
  
  grid.innerHTML = html;
}

function showHoroscope(signId) {
  const sign = getZodiacSign(signId);
  const horoscope = getTodayHoroscope(signId);
  
  document.getElementById('zodiacGrid').style.display = 'none';
  
  const detailDiv = document.getElementById('horoscopeDetail');
  const contentDiv = document.getElementById('horoscopeContent');
  
  const html = `
    <div class="horoscope-content">
      <div class="horoscope-header">
        <div class="symbol">${sign.symbol}</div>
        <h3>${sign.name}</h3>
        <p>${sign.dates}</p>
      </div>
      
      <div class="horoscope-sections">
        <div class="horoscope-section">
          <h4>📅 Today's Overview</h4>
          <p>${horoscope.today}</p>
        </div>
        
        <div class="horoscope-section">
          <h4>❤️ Love & Relationships</h4>
          <p>${horoscope.love}</p>
        </div>
        
        <div class="horoscope-section">
          <h4>💼 Career & Work</h4>
          <p>${horoscope.career}</p>
        </div>
        
        <div class="horoscope-section">
          <h4>🏥 Health & Wellness</h4>
          <p>${horoscope.health}</p>
        </div>
        
        <div class="horoscope-section">
          <h4>💰 Finance & Money</h4>
          <p>${horoscope.finance}</p>
        </div>
      </div>
      
      <div class="lucky-info">
        <div class="lucky-item">
          <strong>Lucky Number</strong>
          <span>${horoscope.lucky.number}</span>
        </div>
        <div class="lucky-item">
          <strong>Lucky Color</strong>
          <span>${horoscope.lucky.color}</span>
        </div>
        <div class="lucky-item">
          <strong>Lucky Time</strong>
          <span>${horoscope.lucky.time}</span>
        </div>
      </div>
    </div>
  `;
  
  contentDiv.innerHTML = html;
  detailDiv.style.display = 'block';
}

function closeHoroscope() {
  document.getElementById('horoscopeDetail').style.display = 'none';
  document.getElementById('zodiacGrid').style.display = 'grid';
}

// ══════════════════════════════════════════════════════════════════
// KUNDALI MATCHING
// ══════════════════════════════════════════════════════════════════

function initializeMatchingForm() {
  const form = document.getElementById('matchingForm');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    handleMatchingSubmit();
  });
}

function handleMatchingSubmit() {
  // Get form values
  const boyName = document.getElementById('m_boy_name').value.trim();
  const boyDob = document.getElementById('m_boy_dob').value;
  const boyTob = document.getElementById('m_boy_tob').value;
  const boyPob = document.getElementById('m_boy_pob').value.trim();
  
  const girlName = document.getElementById('m_girl_name').value.trim();
  const girlDob = document.getElementById('m_girl_dob').value;
  const girlTob = document.getElementById('m_girl_tob').value;
  const girlPob = document.getElementById('m_girl_pob').value.trim();
  
  // Validate
  if (!boyName || !boyDob || !boyTob || !boyPob || !girlName || !girlDob || !girlTob || !girlPob) {
    showError('matchingError', 'Please fill all fields for both persons');
    return;
  }
  
  // Show loader
  showLoader('matchingSubmitText', 'matchingLoader');
  hideError('matchingError');
  
  // Simulate processing
  setTimeout(() => {
    try {
      // Get city coordinates (simplified - using Mumbai as default)
      const boyCity = getCityCoords(boyPob) || {lat: 19.0760, lon: 72.8777, timezone: 'Asia/Kolkata'};
      const girlCity = getCityCoords(girlPob) || {lat: 19.0760, lon: 72.8777, timezone: 'Asia/Kolkata'};
      
      // Generate kundlis
      const boyKundli = generateKundli(boyName, 'male', boyDob, boyTob, boyCity.lat, boyCity.lon, boyCity.timezone);
      const girlKundli = generateKundli(girlName, 'female', girlDob, girlTob, girlCity.lat, girlCity.lon, girlCity.timezone);
      
      // Calculate compatibility
      const compatibility = calculateAshtakoot(boyKundli, girlKundli);
      
      // Hide loader
      hideLoader('matchingSubmitText', 'matchingLoader');
      
      // Display results
      displayMatchingResults(boyKundli, girlKundli, compatibility);
      
      // Scroll to results
      document.getElementById('matchingResults').scrollIntoView({ behavior: 'smooth' });
      
    } catch (error) {
      hideLoader('matchingSubmitText', 'matchingLoader');
      showError('matchingError', 'Error calculating compatibility. Please check your inputs.');
      console.error(error);
    }
  }, 1500);
}

function displayMatchingResults(boy, girl, compatibility) {
  const resultsDiv = document.getElementById('matchingResults');
  
  const compatibilityLevel = compatibility.percentage >= 70 ? 'Excellent' : 
                            compatibility.percentage >= 50 ? 'Good' : 
                            compatibility.percentage >= 30 ? 'Average' : 'Poor';
  
  const html = `
    <div class="compatibility-score">
      <h3>${compatibility.total} / ${compatibility.maxScore}</h3>
      <p>${compatibility.percentage}% Compatible - ${compatibilityLevel} Match</p>
    </div>
    
    <div class="guna-breakdown">
      <h4>Ashtakoot Guna Milan Breakdown</h4>
      <div class="guna-item">
        <span class="guna-name">Varna (Caste/Ego)</span>
        <span class="guna-score">${compatibility.breakdown.varna} / 1</span>
      </div>
      <div class="guna-item">
        <span class="guna-name">Vashya (Mutual Attraction)</span>
        <span class="guna-score">${compatibility.breakdown.vashya} / 2</span>
      </div>
      <div class="guna-item">
        <span class="guna-name">Tara (Birth Star)</span>
        <span class="guna-score">${compatibility.breakdown.tara} / 3</span>
      </div>
      <div class="guna-item">
        <span class="guna-name">Yoni (Sexual Compatibility)</span>
        <span class="guna-score">${compatibility.breakdown.yoni} / 4</span>
      </div>
      <div class="guna-item">
        <span class="guna-name">Graha Maitri (Mental Compatibility)</span>
        <span class="guna-score">${compatibility.breakdown.grahaMaitri} / 5</span>
      </div>
      <div class="guna-item">
        <span class="guna-name">Gana (Temperament)</span>
        <span class="guna-score">${compatibility.breakdown.gana} / 6</span>
      </div>
      <div class="guna-item">
        <span class="guna-name">Bhakoot (Love & Affection)</span>
        <span class="guna-score">${compatibility.breakdown.bhakoot} / 7</span>
      </div>
      <div class="guna-item">
        <span class="guna-name">Nadi (Health & Progeny)</span>
        <span class="guna-score">${compatibility.breakdown.nadi} / 8</span>
      </div>
    </div>
    
    <div class="number-detail-card">
      <h4>🔍 Detailed Analysis</h4>
      <p><strong>${boy.basic.name}'s Moon:</strong> ${boy.planets.Moon.sign} - ${boy.planets.Moon.nakshatra}</p>
      <p><strong>${girl.basic.name}'s Moon:</strong> ${girl.planets.Moon.sign} - ${girl.planets.Moon.nakshatra}</p>
      <p style="margin-top: 15px;">
        ${compatibility.percentage >= 70 ? 
          'This is an excellent match with strong compatibility across multiple dimensions. The couple is likely to have a harmonious and fulfilling relationship.' :
          compatibility.percentage >= 50 ?
          'This is a good match with decent compatibility. With mutual understanding and effort, the relationship can be very successful.' :
          compatibility.percentage >= 30 ?
          'This is an average match. The couple will need to work on understanding each other\'s differences and building compatibility over time.' :
          'This match has challenges. Careful consideration and consultation with an experienced astrologer is recommended before proceeding.'}
      </p>
    </div>
    
    <div class="number-detail-card">
      <h4>⚠️ Dosha Analysis</h4>
      <p><strong>${boy.basic.name}:</strong> 
        ${boy.doshas.mangalDosha.present ? `Mangal Dosha Present (${boy.doshas.mangalDosha.severity})` : 'No Mangal Dosha'}
      </p>
      <p><strong>${girl.basic.name}:</strong> 
        ${girl.doshas.mangalDosha.present ? `Mangal Dosha Present (${girl.doshas.mangalDosha.severity})` : 'No Mangal Dosha'}
      </p>
      <p style="margin-top: 15px;">
        ${boy.doshas.mangalDosha.present && girl.doshas.mangalDosha.present ?
          '✅ Both have Mangal Dosha, which cancels out the negative effects.' :
          boy.doshas.mangalDosha.present || girl.doshas.mangalDosha.present ?
          '⚠️ One person has Mangal Dosha. Remedies and consultation recommended.' :
          '✅ No Mangal Dosha concerns in this match.'}
      </p>
    </div>
    
    <div class="number-detail-card">
      <h4>💡 Recommendations</h4>
      <ul>
        <li>Overall compatibility score is ${compatibility.percentage}% which is considered ${compatibilityLevel.toLowerCase()}</li>
        <li>${compatibility.breakdown.nadi === 8 ? 'Excellent Nadi match ensures healthy progeny' : 'Nadi compatibility needs attention for health and children matters'}</li>
        <li>${compatibility.breakdown.bhakoot >= 5 ? 'Strong emotional and love compatibility' : 'Work on building emotional understanding'}</li>
        <li>Consult with a qualified Vedic astrologer for detailed analysis and remedies</li>
        <li>Consider Muhurta (auspicious timing) for marriage ceremony</li>
      </ul>
    </div>
  `;
  
  resultsDiv.innerHTML = html;
  resultsDiv.style.display = 'block';
}

// ══════════════════════════════════════════════════════════════════
// NUMEROLOGY
// ══════════════════════════════════════════════════════════════════

function initializeNumerologyForm() {
  const form = document.getElementById('numerologyForm');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    handleNumerologySubmit();
  });
}

function handleNumerologySubmit() {
  // Get form values
  const name = document.getElementById('n_name').value.trim();
  const gender = document.getElementById('n_gender').value;
  const dob = document.getElementById('n_dob').value;
  
  // Validate
  if (!name || !gender || !dob) {
    showError('numerologyError', 'Please fill all fields');
    return;
  }
  
  // Show loader
  showLoader('numerologySubmitText', 'numerologyLoader');
  hideError('numerologyError');
  
  // Simulate processing
  setTimeout(() => {
    try {
      // Generate numerology reading
      const reading = generateNumerologyReading(name, gender, dob);
      
      // Hide loader
      hideLoader('numerologySubmitText', 'numerologyLoader');
      
      // Display results
      displayNumerologyResults(reading);
      
      // Scroll to results
      document.getElementById('numerologyResults').scrollIntoView({ behavior: 'smooth' });
      
    } catch (error) {
      hideLoader('numerologySubmitText', 'numerologyLoader');
      showError('numerologyError', 'Error generating numerology reading. Please check your inputs.');
      console.error(error);
    }
  }, 1500);
}

function displayNumerologyResults(reading) {
  const resultsDiv = document.getElementById('numerologyResults');
  
  const html = `
    <h3 style="text-align: center; margin-bottom: 30px;">Numerology Reading for ${reading.basic.name}</h3>
    
    <div class="number-cards">
      <div class="number-card">
        <h5>Mulank</h5>
        <div class="number-value">${reading.numbers.mulank.number}</div>
        <p>Birth Day Number</p>
      </div>
      
      <div class="number-card">
        <h5>Bhagyank</h5>
        <div class="number-value">${reading.numbers.bhagyank.number}</div>
        <p>Destiny Number</p>
      </div>
      
      <div class="number-card">
        <h5>Name Number</h5>
        <div class="number-value">${reading.numbers.nameNumber.number}</div>
        <p>Social Identity</p>
      </div>
      
      <div class="number-card">
        <h5>Kua Number</h5>
        <div class="number-value">${reading.numbers.kuaNumber.number}</div>
        <p>Feng Shui Energy</p>
      </div>
      
      <div class="number-card">
        <h5>Personal Year</h5>
        <div class="number-value">${reading.numbers.personalYear.number}</div>
        <p>${reading.basic.currentYear}</p>
      </div>
    </div>
    
    <div class="number-details">
      <div class="number-detail-card">
        <h4>🎯 Mulank ${reading.numbers.mulank.number} - ${reading.numbers.mulank.name}</h4>
        <div class="detail-section">
          <h5>Ruling Planet</h5>
          <p>${reading.numbers.mulank.data.ruler}</p>
        </div>
        <div class="detail-section">
          <h5>Core Traits</h5>
          <p>${reading.numbers.mulank.data.traits}</p>
        </div>
        <div class="detail-section">
          <h5>Strengths</h5>
          <p>${reading.numbers.mulank.data.strengths}</p>
        </div>
        <div class="detail-section">
          <h5>Challenges</h5>
          <p>${reading.numbers.mulank.data.challenges}</p>
        </div>
        <div class="detail-section">
          <h5>Lucky Elements</h5>
          <ul>
            <li>Days: ${reading.numbers.mulank.data.luckyDays.join(', ')}</li>
            <li>Colors: ${reading.numbers.mulank.data.luckyColors.join(', ')}</li>
            <li>Gems: ${reading.numbers.mulank.data.luckyGems.join(', ')}</li>
          </ul>
        </div>
      </div>
      
      <div class="number-detail-card">
        <h4>🌟 Bhagyank ${reading.numbers.bhagyank.number} - Life Path</h4>
        <div class="detail-section">
          <h5>Life Purpose</h5>
          <p>${reading.numbers.bhagyank.description}</p>
        </div>
        <div class="detail-section">
          <h5>Career Path</h5>
          <p>${reading.numbers.bhagyank.data.career}</p>
        </div>
        <div class="detail-section">
          <h5>Financial Outlook</h5>
          <p>${reading.numbers.bhagyank.data.finance}</p>
        </div>
        <div class="detail-section">
          <h5>Health Focus</h5>
          <p>${reading.numbers.bhagyank.data.health}</p>
        </div>
      </div>
      
      <div class="number-detail-card">
        <h4>💼 Name Number ${reading.numbers.nameNumber.number}</h4>
        <div class="detail-section">
          <h5>Social Perception</h5>
          <p>${reading.numbers.nameNumber.description}</p>
        </div>
        <div class="detail-section">
          <h5>Professional Image</h5>
          <p>${reading.numbers.nameNumber.data.careerTip}</p>
        </div>
        <div class="detail-section">
          <h5>Relationship Style</h5>
          <p>${reading.numbers.nameNumber.data.love}</p>
        </div>
      </div>
      
      <div class="number-detail-card">
        <h4>🧭 Kua Number ${reading.numbers.kuaNumber.number} - Feng Shui</h4>
        <div class="detail-section">
          <h5>Lucky Directions</h5>
          <ul>
            ${reading.numbers.kuaNumber.luckyDirections.map(dir => `<li>${dir}</li>`).join('')}
          </ul>
        </div>
        <div class="detail-section">
          <h5>Energy Guidance</h5>
          <p>Face these directions for important activities, place your desk or bed accordingly for maximum positive energy flow.</p>
        </div>
      </div>
      
      <div class="number-detail-card">
        <h4>📅 Personal Year ${reading.numbers.personalYear.number} (${reading.basic.currentYear})</h4>
        <div class="detail-section">
          <h5>Year Theme</h5>
          <p>${reading.numbers.personalYear.description}</p>
        </div>
        <div class="detail-section">
          <h5>Guidance for This Year</h5>
          <p>${reading.numbers.personalYear.yearGuidance}</p>
        </div>
      </div>
      
      <div class="number-detail-card">
        <h4>💕 Compatibility</h4>
        <div class="detail-section">
          <h5>Most Compatible Numbers</h5>
          <p>${reading.compatibility.romantic.join(', ')}</p>
        </div>
        <div class="detail-section">
          <h5>Advice</h5>
          <p>You naturally harmonize with people having these life path or birth day numbers. However, any relationship can work with understanding and effort.</p>
        </div>
      </div>
    </div>
  `;
  
  resultsDiv.innerHTML = html;
  resultsDiv.style.display = 'block';
}

// ══════════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ══════════════════════════════════════════════════════════════════

function showError(elementId, message) {
  const errorDiv = document.getElementById(elementId);
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.classList.add('active');
  }
}

function hideError(elementId) {
  const errorDiv = document.getElementById(elementId);
  if (errorDiv) {
    errorDiv.classList.remove('active');
  }
}

function showLoader(textId, loaderId) {
  const textEl = document.getElementById(textId);
  const loaderEl = document.getElementById(loaderId);
  if (textEl) textEl.style.display = 'none';
  if (loaderEl) loaderEl.style.display = 'block';
}

function hideLoader(textId, loaderId) {
  const textEl = document.getElementById(textId);
  const loaderEl = document.getElementById(loaderId);
  if (textEl) textEl.style.display = 'inline';
  if (loaderEl) loaderEl.style.display = 'none';
}
