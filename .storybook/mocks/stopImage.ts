import type { ImageSourcePropType } from 'react-native';

// Vite serves public images by URL; Metro resolves the native bundled assets.
export function getStopImageSource(imageUrl: string | null | undefined): ImageSourcePropType | null {
  const key = imageUrl?.trim().toLowerCase() ?? '';
  if (/^https?:\/\//.test(key)) return { uri: imageUrl?.trim() };
  if (['/images/library.png', 'library', 'library.png'].includes(key)) {
    return { uri: '/images/Campus-connect-Library.jpeg' };
  }
  if (['/images/campus-welcome.png', 'campus-welcome', 'campus-welcome.png'].includes(key)) {
    return { uri: '/images/Campus-Proximus.jpg' };
  }
  if (key === '/images/campus-c200.jpg') return { uri: '/images/Campus-C200.jpg' };
  if (key === '/images/campus-cafetaria.jpg') return { uri: '/images/Campus-Cafetaria.jpg' };
  if (key === '/images/campus-main-aula.jpeg') return { uri: '/images/Campus-Main-Aula.jpeg' };
  if (key === '/images/campus-booking.webp') return { uri: '/images/Campus-Booking.webp' };
  return null;
}

export function getWelcomeImageSource(): ImageSourcePropType {
  return { uri: '/images/Campus-Proximus.jpg' };
}
