import type { ImageSourcePropType } from 'react-native';

const localStopImages: Record<string, ImageSourcePropType> = {
  // The entrance and library keys keep their old names because stop data (including Supabase) refers to them.
  '/images/campus-welcome.png': require('../../public/images/Campus-Proximus.jpg'),
  'campus-welcome': require('../../public/images/Campus-Proximus.jpg'),
  'campus-welcome.png': require('../../public/images/Campus-Proximus.jpg'),
  '/images/library.png': require('../../public/images/Campus-connect-Library.jpeg'),
  library: require('../../public/images/Campus-connect-Library.jpeg'),
  'library.png': require('../../public/images/Campus-connect-Library.jpeg'),
  '/images/campus-c200.jpg': require('../../public/images/Campus-C200.jpg'),
  '/images/campus-cafetaria.jpg': require('../../public/images/Campus-Cafetaria.jpg'),
  '/images/campus-main-aula.jpeg': require('../../public/images/Campus-Main-Aula.jpeg'),
  '/images/campus-booking.webp': require('../../public/images/Campus-Booking.webp'),
};

export function getStopImageSource(imageUrl: string | null | undefined): ImageSourcePropType | null {
  const imageKey = imageUrl?.trim().toLowerCase() ?? '';

  if (/^https?:\/\//i.test(imageKey)) {
    return { uri: imageUrl?.trim() };
  }

  return localStopImages[imageKey] ?? null;
}

export function getWelcomeImageSource(): ImageSourcePropType {
  return require('../../public/images/Campus-Proximus.jpg');
}
