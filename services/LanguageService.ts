export class LanguageService {
  private static translations = {
    en: {
      // Home Screen
      goodMorning: 'Good Morning',
      todaysWeather: "Today's Weather",
      quickActions: 'Quick Actions',
      todaysTips: "Today's Tips",
      cropRecommendation: 'Crop Recommendation',
      getAiRecommendations: 'Get AI-powered crop suggestions',
      diseaseDetection: 'Disease Detection',
      scanCropImages: 'Scan crop images for diseases',
      marketPrices: 'Market Prices',
      checkLatestPrices: 'Check latest mandi prices',
      todaysTipContent: 'Plant your seeds 2-3 cm deep for optimal germination. Water regularly but avoid waterlogging.',
      
      // Weather
      feels: 'Feels',
      humidity: 'Humidity',
      rainfall: 'Rainfall',
      
      // Voice
      voiceInput: 'Voice Input',
      youSaid: 'You said',
      
      // Recommendations
      aiPoweredSuggestions: 'AI-powered crop suggestions',
      searchCrops: 'Search crops...',
      soilAnalysis: 'Soil Analysis',
      level: 'Level',
      nitrogen: 'Nitrogen',
      phosphorus: 'Phosphorus',
      potassium: 'Potassium',
      moisture: 'Moisture',
      soilTemp: 'Soil Temp',
      lastAnalyzed: 'Last analyzed',
      yesterday: 'yesterday',
      getRecommendations: 'Get Recommendations',
      analyzing: 'Analyzing...',
      topRecommendations: 'Top Recommendations',
      recommendationsUpdated: 'Recommendations Updated',
      recommendationsDescription: 'New crop recommendations based on current conditions',
      howItWorks: 'How It Works',
      aiAnalysisInfo: 'AI analyzes your soil, weather, and market data',
      marketDataInfo: 'Real-time market prices from nearby mandis',
      sustainabilityInfo: 'Eco-friendly farming practices recommended',
      profitability: 'Profit',
      sustainability: 'Eco Score',
      yield: 'Yield',
      currentPrice: 'Current Price',
      whyRecommended: 'Why recommended',
      season: 'Season',
      stable: 'Stable',
      rising: 'Rising',
      falling: 'Falling',
      
      // Disease Detection
      scanCropForDiseases: 'Scan your crops for diseases',
      howToScan: 'How to Scan',
      scanInstructions: 'Take a clear photo of the affected crop area in good lighting',
      takePicture: 'Take Picture',
      retakePicture: 'Retake Picture',
      uploadFromGallery: 'Upload from Gallery',
      photographyTips: 'Photography Tips',
      tip1: 'Ensure good lighting for clear images',
      tip2: 'Focus on the affected leaf or plant area',
      tip3: 'Keep the camera steady to avoid blur',
      analyzingImage: 'Analyzing image...',
      analysisComplete: 'Analysis Complete',
      diseaseDetectionComplete: 'Disease detection analysis is complete',
      permissionRequired: 'Permission Required',
      cameraPermissionMessage: 'Camera permission is needed to take pictures',
      diseaseDetected: 'Disease Detected',
      plantHealthy: 'Plant Appears Healthy',
      confidence: 'Confidence',
      mild: 'Mild',
      moderate: 'Moderate',
      severe: 'Severe',
      treatments: 'Treatments',
      prevention: 'Prevention',
      organicSolutions: 'Organic Solutions',
      getDetailedReport: 'Get Detailed Report',
      contactExpert: 'Contact Expert',
      
      // Market
      liveMarketData: 'Live market data from nearby mandis',
      allCrops: 'All Crops',
      grains: 'Grains',
      vegetables: 'Vegetables',
      fruits: 'Fruits',
      pricesUp: 'Prices Up',
      pricesDown: 'Prices Down',
      todaysPrices: "Today's Prices",
      nearbyMandis: 'Nearby Mandis',
      marketInsights: 'Market Insights',
      priceAlert: 'Price Alert',
      tomatoPriceAlert: 'Tomato prices have dropped 20%. Good time to sell stored produce.',
      demandForecast: 'Demand Forecast',
      riceDemandForecast: 'Rice demand expected to rise next month due to festival season.',
      
      // Profile
      profile: 'Profile',
      farmInformation: 'Farm Information',
      farmSize: 'Farm Size',
      experience: 'Experience',
      cropsGrown: 'Crops Grown',
      preferences: 'Preferences',
      language: 'Language',
      notifications: 'Notifications',
      pushNotifications: 'Push notifications',
      offlineMode: 'Offline Mode',
      saveDataLocally: 'Save data locally',
      support: 'Support',
      help: 'Help',
      faqsAndSupport: 'FAQs and support',
      settings: 'Settings',
      appSettings: 'App settings',
      logout: 'Logout',
      logoutConfirmation: 'Are you sure you want to logout?',
      cancel: 'Cancel',
      selectLanguage: 'Select Language'
    },
    hi: {
      // Home Screen
      goodMorning: 'सुप्रभात',
      todaysWeather: 'आज का मौसम',
      quickActions: 'त्वरित कार्य',
      todaysTips: 'आज के सुझाव',
      cropRecommendation: 'फसल सुझाव',
      getAiRecommendations: 'AI द्वारा फसल सुझाव प्राप्त करें',
      diseaseDetection: 'रोग पहचान',
      scanCropImages: 'फसल रोग के लिए स्कैन करें',
      marketPrices: 'बाजार भाव',
      checkLatestPrices: 'नवीनतम मंडी भाव देखें',
      todaysTipContent: 'अपने बीजों को 2-3 सेमी गहरा बोएं। नियमित पानी दें लेकिन जलभराव से बचें।',
      
      // Weather
      feels: 'महसूस',
      humidity: 'आर्द्रता',
      rainfall: 'बारिश',
      
      // Voice
      voiceInput: 'आवाज इनपुट',
      youSaid: 'आपने कहा',
      
      // Common
      stable: 'स्थिर',
      rising: 'बढ़ रहा',
      falling: 'गिर रहा',
      cancel: 'रद्द करें',
      
      // Profile
      profile: 'प्रोफाइल',
      language: 'भाषा',
      logout: 'लॉगआउट',
      selectLanguage: 'भाषा चुनें'
    }
  };

  static getText(key: string, language: string): string {
    const translations = this.translations[language as keyof typeof this.translations] || this.translations.en;
    return translations[key as keyof typeof translations] || key;
  }

  static getLanguageName(code: string): string {
    const names = {
      en: 'English',
      hi: 'हिन्दी',
      kn: 'ಕನ್ನಡ',
      ta: 'தமிழ்'
    };
    return names[code as keyof typeof names] || 'English';
  }
}