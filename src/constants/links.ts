export const BOOKING_URL = 'https://rooster.ucll.be/freemeetingtime/find?continue';

export const UCLL_APP_URLS = {
  android: 'https://play.google.com/store/apps/details?id=be.ucll.app',
  ios: 'https://apps.apple.com/be/app/ucll/id1436391473',
  web: 'https://intranet.ucll.be/nl/medewerker/diensten/ict/ucll-app',
};

// 360° photos by stop id, loaded from UCLL's campus map. Get UCLL's permission before publishing.
export const PANORAMA_URLS: Record<string, string> = {
  entrance: 'https://www.ucll.be/sites/default/files/CampusMap/assets/360/PXM/PXM_ingang.jpg',
  library: 'https://www.ucll.be/sites/default/files/CampusMap/assets/360/PXM/G3_PXM_BIB1.jpg',
  'find-your-study-spot': 'https://www.ucll.be/sites/default/files/CampusMap/assets/360/PXM/PXM_koffiehoek.jpg',
};
