# JyotishVeda - Complete Vedic Astrology Platform

A comprehensive, production-ready Vedic astrology website with accurate calculations and professional design.

## 🌟 Features

### 1. **Free Kundli / Birth Chart**
- Complete Vedic birth chart generation
- North Indian & South Indian chart styles
- Accurate planetary positions with degrees
- 27 Nakshatras with pada
- Vimshottari Dasha (120-year cycle)
- KP System analysis
- Ashtakvarga bindus
- Divisional charts (Navamsa, etc.)
- Yogas and Doshas detection
- Detailed life predictions

### 2. **Daily Horoscope**
- Predictions for all 12 zodiac signs
- Today's overview, love, career, health, finance
- Lucky numbers, colors, and times

### 3. **Kundali Matching (Gun Milan)**
- Ashtakoot compatibility (36 gunas)
- Detailed guna breakdown
- Mangal Dosha check
- Compatibility score and recommendations

### 4. **Numerology**
- Mulank (Birth Day Number)
- Bhagyank (Destiny Number)
- Name Number (Chaldean system)
- Kua Number (Feng Shui)
- Personal Year 2026
- Detailed interpretations for each number

### 5. **Vedic Astrology Information**
- Educational content about Jyotish
- 9 Planets, 27 Nakshatras, 12 Houses
- Dasha system explained

## 📁 Files Structure

```
jyotish-platform/
├── index.html              # Main HTML structure (7 sections)
├── style.css               # Complete responsive CSS (600+ lines)
├── cities.js               # 150+ cities database with lat/lon
├── astro-engine.js         # Vedic calculations engine (800+ lines)
├── numerology-engine.js    # Numerology system (500+ lines)
├── horoscope-data.js       # Daily predictions (400+ lines)
├── app.js                  # Main controller (900+ lines)
└── README.md               # This file
```

## 🎨 Design

**DrikPanchang-inspired color scheme:**
- Saffron: #e8720c
- Dark Brown: #3d1a00
- Cream: #fdf6e3
- Gold: #d4a017
- White cards with orange borders

**Responsive:**
- Desktop: Full layout with multi-column grids
- Tablet: Adjusted columns
- Mobile: Stacked layout with hamburger menu

## 🔧 Technical Details

### Astronomical Calculations
- **Julian Day**: Meeus formula for accurate date conversion
- **Ayanamsa**: Lahiri (23.85° at J2000, +50.27" per year)
- **Ascendant**: GMST → LST → atan2 formula with obliquity correction
- **Planets**: VSOP87 simplified mean longitudes for 9 Vedic planets
- **Nakshatras**: 27 divisions of 13°20' each, with pada 1-4
- **Dasha**: Vimshottari from Moon's nakshatra position

### Chart Formats
- **North Indian**: Diamond style with 12 triangular sections (exact format as shown in reference image)
- **South Indian**: 4x4 grid with fixed signs
- **Navamsa**: D9 divisional chart

### Location System
- 150+ cities with accurate coordinates
- Fuzzy search with scoring algorithm
- Browser geolocation detection
- Timezone support

## 🚀 How to Use

1. **Open the website:**
   ```bash
   open /Users/manishkumarchaurasia/Documents/jyotish-platform/index.html
   ```
   Or double-click `index.html` in Finder

2. **Navigate sections:**
   - Click navbar links to jump to any section
   - All sections are on one page (single-page app)

3. **Generate Kundli:**
   - Fill in name, gender, date, time, place
   - Use city autocomplete or location detection
   - Click "Generate My Kundli"
   - Explore 7 tabs: Basic, Kundli, KP, Ashtakvarga, Charts, Dasha, Report

4. **Check Daily Horoscope:**
   - Click your zodiac sign
   - Read detailed predictions

5. **Match Kundalis:**
   - Enter both partners' details
   - Get compatibility score (out of 36)

6. **Get Numerology Reading:**
   - Enter name and birth date
   - See all your numbers and meanings

## 📱 Mobile Support

Fully responsive with:
- Hamburger menu navigation
- Stacked forms on small screens
- Touch-friendly buttons
- Optimized chart rendering

## 🎯 Accuracy

All calculations use proper astronomical formulas:
- Sidereal zodiac (not tropical)
- Lahiri ayanamsa (standard in Vedic astrology)
- Accurate planetary positions
- Proper house calculations based on location

## 🔮 Yogas & Doshas Detected

**Auspicious Yogas:**
- Gaja Kesari Yoga
- Dhana Yoga
- Raj Yoga
- Budh Aditya Yoga

**Doshas:**
- Mangal Dosha (with severity: Low/Medium/High)
- Kaal Sarp Dosha

## 📊 Kundali Matching (Ashtakoot)

8 Kootas analyzed:
1. Varna (1 point)
2. Vashya (2 points)
3. Tara (3 points)
4. Yoni (4 points)
5. Graha Maitri (5 points)
6. Gana (6 points)
7. Bhakoot (7 points)
8. Nadi (8 points)

**Total: 36 points**
- 18-24: Average compatibility
- 25-32: Good compatibility
- 33-36: Excellent compatibility

## 🌐 Browser Support

Works on all modern browsers:
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- For entertainment and self-reflection purposes
- Consult a qualified Jyotishi for important life decisions
- All calculations are based on Vedic (sidereal) system
- Location accuracy affects ascendant calculation

## 🎓 Educational Value

This platform teaches users about:
- Vedic astrology principles
- Planetary influences
- Nakshatra system
- Dasha periods
- Numerology meanings
- Compatibility factors

---

**Built with:** Pure JavaScript, HTML5, CSS3 (no frameworks)
**Total Lines:** ~4000+ lines of production code
**Status:** Production-ready ✅
