// ══════════════════════════════════════════════════════════════════
// DAILY HOROSCOPE DATA - Predictions for 12 zodiac signs
// ══════════════════════════════════════════════════════════════════

const ZODIAC_SIGNS = [
  {
    id: 'aries',
    name: 'Aries',
    symbol: '♈',
    dates: 'Mar 21 - Apr 19',
    element: 'Fire',
    ruler: 'Mars',
    color: '#ef4444'
  },
  {
    id: 'taurus',
    name: 'Taurus',
    symbol: '♉',
    dates: 'Apr 20 - May 20',
    element: 'Earth',
    ruler: 'Venus',
    color: '#10b981'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    symbol: '♊',
    dates: 'May 21 - Jun 20',
    element: 'Air',
    ruler: 'Mercury',
    color: '#f59e0b'
  },
  {
    id: 'cancer',
    name: 'Cancer',
    symbol: '♋',
    dates: 'Jun 21 - Jul 22',
    element: 'Water',
    ruler: 'Moon',
    color: '#8b5cf6'
  },
  {
    id: 'leo',
    name: 'Leo',
    symbol: '♌',
    dates: 'Jul 23 - Aug 22',
    element: 'Fire',
    ruler: 'Sun',
    color: '#f97316'
  },
  {
    id: 'virgo',
    name: 'Virgo',
    symbol: '♍',
    dates: 'Aug 23 - Sep 22',
    element: 'Earth',
    ruler: 'Mercury',
    color: '#84cc16'
  },
  {
    id: 'libra',
    name: 'Libra',
    symbol: '♎',
    dates: 'Sep 23 - Oct 22',
    element: 'Air',
    ruler: 'Venus',
    color: '#ec4899'
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    symbol: '♏',
    dates: 'Oct 23 - Nov 21',
    element: 'Water',
    ruler: 'Mars',
    color: '#dc2626'
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    symbol: '♐',
    dates: 'Nov 22 - Dec 21',
    element: 'Fire',
    ruler: 'Jupiter',
    color: '#a855f7'
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    symbol: '♑',
    dates: 'Dec 22 - Jan 19',
    element: 'Earth',
    ruler: 'Saturn',
    color: '#0891b2'
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    symbol: '♒',
    dates: 'Jan 20 - Feb 18',
    element: 'Air',
    ruler: 'Saturn',
    color: '#06b6d4'
  },
  {
    id: 'pisces',
    name: 'Pisces',
    symbol: '♓',
    dates: 'Feb 19 - Mar 20',
    element: 'Water',
    ruler: 'Jupiter',
    color: '#6366f1'
  }
];

const DAILY_HOROSCOPE = {
  aries: {
    today: 'Today brings opportunities for leadership and taking initiative in your professional life. Your natural confidence will attract positive attention from superiors. A new project or responsibility may come your way. Trust your instincts and don\'t hesitate to showcase your abilities. However, be mindful of being too aggressive in your approach. Collaboration will yield better results than going solo.',
    love: 'Romance is in the air for Aries natives. Single Aries may encounter someone interesting through work or social gatherings. Those in relationships should plan something spontaneous to reignite the spark. Express your feelings openly but avoid being too demanding. Your partner appreciates your passion but also needs space to breathe.',
    career: 'Professional growth is on the horizon. Your innovative ideas will be well-received by colleagues and superiors. This is an excellent time to pitch new projects or ask for additional responsibilities. However, avoid rushing into decisions without proper planning. Take calculated risks and your efforts will be rewarded.',
    health: 'Energy levels are high today. Channel this vitality into physical activities like sports or gym workouts. However, be cautious of minor injuries due to haste. Practice mindfulness and avoid overexertion. Stay hydrated and maintain a balanced diet to sustain your energy throughout the day.',
    finance: 'Financial gains are possible through unexpected sources. A pending payment may come through, or you might receive a bonus. However, avoid impulsive purchases. Focus on long-term investments rather than short-term gratification. Consult with a financial advisor before making major monetary decisions.',
    lucky: {
      number: 7,
      color: 'Red',
      time: '10am-12pm',
      direction: 'East'
    }
  },
  
  taurus: {
    today: 'Stability and comfort are your themes today. Focus on consolidating your resources and strengthening existing foundations. Your practical approach will help solve a long-standing problem. Avoid making hasty decisions, especially regarding finances. Take time to enjoy simple pleasures and connect with nature. Your patience will be tested but will ultimately lead to positive outcomes.',
    love: 'Relationships require attention and nurturing today. Show appreciation for your partner through small gestures. Single Taurus natives should focus on building genuine connections rather than rushing into romance. Communication is key - express your needs clearly but also listen to your partner\'s perspective. Plan a cozy evening at home.',
    career: 'Steady progress continues in your professional life. Your reliability and dedication are noticed by superiors. Focus on completing pending tasks rather than starting new projects. Collaboration with colleagues will be fruitful. Avoid workplace gossip and maintain professional boundaries. Your hard work is building towards significant recognition.',
    health: 'Physical well-being is good, but mental stress may need attention. Practice relaxation techniques like meditation or yoga. Pay attention to your diet and avoid overindulgence in comfort foods. Regular exercise will help maintain your energy levels. Listen to your body and rest when needed.',
    finance: 'Financial stability is strong. This is a good time to review your budget and savings plans. Avoid unnecessary expenses and focus on building your emergency fund. Investment opportunities in real estate or stable assets look promising. Seek professional advice before making major financial commitments.',
    lucky: {
      number: 6,
      color: 'Green',
      time: '2pm-4pm',
      direction: 'South'
    }
  },
  
  gemini: {
    today: 'Communication and versatility are your strengths today. Multiple opportunities for networking and learning present themselves. Your curiosity leads you to interesting discoveries. However, avoid spreading yourself too thin. Focus on quality over quantity in your interactions. Mental agility helps you navigate complex situations with ease.',
    love: 'Intellectual connection is important in relationships today. Engage in meaningful conversations with your partner. Single Geminis may meet someone through social media or intellectual gatherings. Keep communication light and fun. Avoid overthinking or analyzing every aspect of your relationship. Spontaneity brings joy.',
    career: 'Your communication skills shine in the workplace. Presentations, meetings, and negotiations go well. This is an excellent time to pitch ideas or collaborate on creative projects. However, avoid taking on too many tasks simultaneously. Prioritize and delegate when possible. Your adaptability impresses superiors.',
    health: 'Mental stimulation is important but don\'t neglect physical health. Nervous energy may cause restlessness. Practice breathing exercises and ensure adequate sleep. Avoid excessive caffeine. Light exercises like walking or swimming help balance your energy. Stay hydrated throughout the day.',
    finance: 'Multiple income streams are possible. Your versatility opens doors to side projects or freelance opportunities. However, avoid risky investments or get-rich-quick schemes. Focus on diversifying your income sources steadily. Keep track of all expenses and maintain organized financial records.',
    lucky: {
      number: 5,
      color: 'Yellow',
      time: '11am-1pm',
      direction: 'West'
    }
  },
  
  cancer: {
    today: 'Emotional sensitivity is heightened today. Trust your intuition as it guides you towards the right decisions. Family matters require attention and care. Create a nurturing environment at home. Your empathetic nature helps someone in need. However, avoid absorbing others\' negative emotions. Set healthy boundaries while remaining compassionate.',
    love: 'Deep emotional connections are favored. Express your feelings openly to your partner. Single Cancers may reconnect with someone from the past. Focus on building emotional security in relationships. Plan intimate moments at home. Your caring nature attracts positive attention. Listen to your heart.',
    career: 'Workplace relationships improve through your diplomatic approach. Your ability to understand others\' perspectives makes you valuable in team settings. Focus on projects that involve helping or nurturing others. Avoid taking criticism personally. Your dedication and loyalty are recognized by superiors.',
    health: 'Emotional well-being directly affects physical health today. Practice self-care and stress management. Water-based activities like swimming bring relaxation. Pay attention to digestive health. Comfort foods are tempting but maintain balance. Spend time near water or in nature for rejuvenation.',
    finance: 'Financial security is important to you. Focus on saving and building long-term wealth. Avoid emotional spending or lending money without proper agreements. Real estate investments look favorable. Consult family members before major financial decisions. Your cautious approach protects your resources.',
    lucky: {
      number: 2,
      color: 'White',
      time: '6pm-8pm',
      direction: 'North'
    }
  },
  
  leo: {
    today: 'Your natural charisma and confidence are at their peak. Leadership opportunities present themselves. Your creative ideas inspire others. However, balance confidence with humility. Collaboration brings better results than solo efforts. Your generosity and warmth attract positive attention. Shine your light but allow others to shine too.',
    love: 'Romance and passion are highlighted. Your magnetic personality attracts admirers. Single Leos may meet someone special at social events. Those in relationships should plan something grand and romantic. Express your love dramatically but also listen to your partner\'s needs. Your warmth creates deep connections.',
    career: 'Professional recognition and advancement are possible. Your leadership skills are noticed by higher-ups. This is an excellent time to take on challenging projects or leadership roles. However, avoid being too dominating. Inspire and motivate your team rather than commanding. Your creativity leads to innovative solutions.',
    health: 'Vitality and energy are strong. Channel this into physical activities and creative pursuits. However, avoid overexertion or showing off. Pay attention to heart health and maintain regular exercise. Your positive attitude contributes to overall well-being. Stay active but also allow time for rest.',
    finance: 'Financial opportunities come through creative ventures or leadership positions. Your confidence attracts prosperity. However, avoid extravagant spending or risky investments. Balance generosity with practical financial planning. Investments in entertainment or creative industries look promising. Maintain financial discipline.',
    lucky: {
      number: 1,
      color: 'Gold',
      time: '12pm-2pm',
      direction: 'East'
    }
  },
  
  virgo: {
    today: 'Attention to detail and analytical thinking serve you well today. Your practical approach solves complex problems. Organization and planning bring order to chaos. However, avoid being overly critical of yourself or others. Perfectionism may cause unnecessary stress. Focus on progress rather than perfection. Your helpful nature is appreciated.',
    love: 'Practical expressions of love are important. Show care through helpful actions rather than grand gestures. Single Virgos may meet someone through work or daily routines. Communication should be clear and honest. Avoid being too critical of your partner. Small acts of service strengthen bonds.',
    career: 'Your efficiency and attention to detail are highly valued. This is an excellent time to organize, plan, and improve systems. Your analytical skills help identify and solve problems. However, avoid getting lost in minor details. Focus on the bigger picture while maintaining quality. Your dedication impresses superiors.',
    health: 'Health consciousness is strong. This is a good time to start new health routines or improve existing ones. Pay attention to digestive health and nutrition. Avoid stress-related ailments through relaxation techniques. Regular exercise and proper diet maintain your well-being. Listen to your body\'s signals.',
    finance: 'Financial planning and budgeting are favored. Your practical approach to money management ensures stability. This is a good time to review expenses and cut unnecessary costs. Avoid risky investments. Focus on steady, reliable income sources. Your careful planning builds long-term wealth.',
    lucky: {
      number: 5,
      color: 'Green',
      time: '9am-11am',
      direction: 'South'
    }
  },
  
  libra: {
    today: 'Balance and harmony are your focus today. Your diplomatic skills help resolve conflicts. Aesthetic appreciation brings joy - surround yourself with beauty. Social interactions are favored. However, avoid indecisiveness. Trust your judgment and make necessary choices. Your charm and grace attract positive opportunities.',
    love: 'Romantic relationships flourish under harmonious energy. Your charm attracts admirers. Single Libras may meet someone at social gatherings or through friends. Focus on creating balance in relationships. Avoid people-pleasing at the cost of your own needs. Open communication strengthens partnerships.',
    career: 'Collaboration and teamwork bring success. Your ability to see multiple perspectives makes you valuable in negotiations. Creative projects and partnerships are favored. However, avoid procrastination due to indecisiveness. Make timely decisions. Your diplomatic approach resolves workplace conflicts effectively.',
    health: 'Balance is key to health today. Avoid extremes in diet or exercise. Gentle activities like yoga or tai chi are beneficial. Pay attention to kidney health and stay hydrated. Stress from indecision may affect well-being. Practice decision-making to reduce mental strain.',
    finance: 'Financial partnerships or joint ventures look promising. Your fair approach to money matters builds trust. However, avoid overspending on luxury items or social activities. Maintain balance between saving and spending. Investments in art or beauty-related fields may be profitable.',
    lucky: {
      number: 6,
      color: 'Pink',
      time: '3pm-5pm',
      direction: 'West'
    }
  },
  
  scorpio: {
    today: 'Intensity and transformation characterize your day. Deep insights and intuitive understanding guide you. Your determination helps overcome obstacles. However, avoid being too secretive or controlling. Trust and openness strengthen relationships. Your powerful presence commands respect. Channel intensity into productive pursuits.',
    love: 'Passionate and deep connections are highlighted. Your magnetic personality attracts intense relationships. Single Scorpios may experience powerful attractions. Those in relationships should focus on emotional intimacy and trust. Avoid jealousy or possessiveness. Vulnerability strengthens bonds.',
    career: 'Your investigative skills and determination lead to breakthroughs. This is an excellent time for research, analysis, or transformative projects. Your ability to see beneath the surface reveals hidden opportunities. However, avoid power struggles. Use your influence wisely and ethically.',
    health: 'Emotional intensity affects physical health. Practice stress management and emotional release techniques. Pay attention to reproductive health and elimination systems. Avoid suppressing emotions. Physical activities that release tension are beneficial. Maintain healthy boundaries.',
    finance: 'Financial transformation is possible through investments or inheritance. Your strategic thinking identifies profitable opportunities. However, avoid risky speculation or secretive dealings. Focus on long-term wealth building. Joint finances require clear agreements and trust.',
    lucky: {
      number: 9,
      color: 'Maroon',
      time: '8pm-10pm',
      direction: 'North'
    }
  },
  
  sagittarius: {
    today: 'Adventure and expansion call to you today. Your optimistic outlook attracts positive opportunities. Learning and exploration bring joy. However, avoid overcommitting or being too blunt. Your enthusiasm is contagious but needs direction. Focus on meaningful pursuits. Your philosophical nature provides wisdom to others.',
    love: 'Freedom and adventure in relationships are important. Single Sagittarians may meet someone during travel or educational pursuits. Those in relationships should plan exciting activities together. Avoid being too restless or commitment-phobic. Honest communication strengthens bonds. Share your dreams and visions.',
    career: 'Opportunities for growth and expansion arise. Your visionary thinking impresses superiors. This is a good time for travel, training, or taking on international projects. However, avoid overconfidence or promising more than you can deliver. Your enthusiasm motivates teams effectively.',
    health: 'Physical activity and outdoor adventures boost well-being. Your active nature needs regular exercise. However, avoid accidents due to overconfidence. Pay attention to hip and thigh health. Maintain flexibility through stretching. Your positive attitude contributes to overall health.',
    finance: 'Financial opportunities come through education, travel, or international connections. Your optimistic approach attracts abundance. However, avoid risky speculation or overspending on adventures. Focus on investments in education or long-term growth. Maintain financial discipline while pursuing dreams.',
    lucky: {
      number: 3,
      color: 'Purple',
      time: '1pm-3pm',
      direction: 'East'
    }
  },
  
  capricorn: {
    today: 'Discipline and ambition drive your actions today. Your practical approach to goals brings steady progress. Responsibility and duty are important. However, avoid being too rigid or pessimistic. Balance work with relaxation. Your perseverance inspires others. Long-term planning yields positive results.',
    love: 'Serious and committed relationships are favored. Your loyal nature attracts stable partners. Single Capricorns may meet someone through work or professional settings. Express emotions more openly. Avoid being too reserved or work-focused. Quality time strengthens relationships.',
    career: 'Professional advancement through hard work and dedication. Your reliability and competence are recognized by superiors. This is an excellent time to take on leadership roles or major responsibilities. However, avoid being too controlling. Delegate and trust your team. Your strategic planning ensures success.',
    health: 'Bone and joint health require attention. Regular exercise and proper posture are important. Avoid stress-related ailments through relaxation. Your disciplined approach to health routines brings positive results. Balance work stress with adequate rest. Maintain a structured health regimen.',
    finance: 'Financial stability through careful planning and hard work. Your conservative approach to money ensures security. This is a good time to invest in real estate or long-term assets. Avoid get-rich-quick schemes. Your patience and discipline build substantial wealth over time.',
    lucky: {
      number: 8,
      color: 'Black',
      time: '7am-9am',
      direction: 'South'
    }
  },
  
  aquarius: {
    today: 'Innovation and independence characterize your day. Your unique perspective offers fresh solutions. Social connections and humanitarian causes are important. However, avoid being too detached or rebellious. Balance individuality with cooperation. Your progressive thinking inspires change. Embrace your uniqueness.',
    love: 'Unconventional approaches to relationships work well. Friendship forms the foundation of romance. Single Aquarians may meet someone through social groups or online. Those in relationships need intellectual stimulation and freedom. Avoid emotional detachment. Express feelings more openly.',
    career: 'Innovative ideas and technological skills are valued. Your ability to think outside the box solves complex problems. This is an excellent time for teamwork, networking, or implementing new systems. However, avoid being too rebellious. Work within structures while introducing improvements.',
    health: 'Mental stimulation is important but don\'t neglect physical health. Circulation and nervous system require attention. Group activities or team sports are beneficial. Avoid stress from overthinking. Practice grounding techniques. Your unique approach to health brings positive results.',
    finance: 'Financial opportunities through technology, innovation, or group ventures. Your progressive thinking identifies future trends. However, avoid impulsive investments in unproven technologies. Focus on diversification and long-term growth. Collaborative financial ventures may be profitable.',
    lucky: {
      number: 4,
      color: 'Blue',
      time: '4pm-6pm',
      direction: 'West'
    }
  },
  
  pisces: {
    today: 'Intuition and compassion guide your actions today. Your empathetic nature helps others. Creative and spiritual pursuits bring fulfillment. However, avoid escapism or absorbing others\' problems. Set healthy boundaries. Your imagination opens new possibilities. Trust your inner guidance.',
    love: 'Romantic and idealistic connections are highlighted. Your compassionate nature attracts soulful relationships. Single Pisces may experience karmic connections. Those in relationships should focus on spiritual and emotional bonding. Avoid unrealistic expectations. Express love through creative gestures.',
    career: 'Creative and healing professions are favored. Your intuitive understanding of others makes you valuable in counseling or artistic roles. However, avoid being too dreamy or impractical. Ground your visions in reality. Your compassionate approach creates positive workplace relationships.',
    health: 'Emotional and spiritual health affect physical well-being. Practice meditation, yoga, or other spiritual practices. Pay attention to feet and immune system. Avoid substance abuse or escapist behaviors. Water-based activities bring healing. Listen to your body\'s subtle signals.',
    finance: 'Financial intuition is strong but needs practical application. Avoid impulsive spending or lending money without proper agreements. Creative ventures may bring income. However, maintain clear financial boundaries. Seek professional advice for major decisions. Your generosity needs balance with practicality.',
    lucky: {
      number: 7,
      color: 'Sea Green',
      time: '5pm-7pm',
      direction: 'North'
    }
  }
};

/**
 * Get today's horoscope for a zodiac sign
 */
function getTodayHoroscope(signId) {
  return DAILY_HOROSCOPE[signId] || DAILY_HOROSCOPE.aries;
}

/**
 * Get all zodiac signs
 */
function getAllZodiacSigns() {
  return ZODIAC_SIGNS;
}

/**
 * Get zodiac sign by ID
 */
function getZodiacSign(signId) {
  return ZODIAC_SIGNS.find(sign => sign.id === signId);
}
