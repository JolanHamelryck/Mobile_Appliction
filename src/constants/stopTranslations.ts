import type { Stop } from '@/types/Stop';

type StopText = Pick<Stop, 'title' | 'description' | 'category' | 'studentTip'>;

// Stop content translations also live in Supabase columns; missing values fall back to English.
export const DUTCH_STOPS: Record<string, StopText> = {
  entrance: {
    title: 'Ingang',
    description: 'Start hier je rondleiding op Campus Proximus.',
    category: 'Aankomst',
    studentTip: 'Neem even de tijd om je te oriënteren voor je naar binnen gaat.',
  },
  library: {
    title: 'Bibliotheek',
    description: 'De bibliotheek ligt op de tweede verdieping van blok D, in lokaal D230. Het is jouw plek om te focussen, een goed boek te vinden of samen aan je volgende grote idee te werken.',
    category: 'Studie & focus',
    studentTip: 'Probeer een plaats bij het raam als je wat extra focus nodig hebt.',
  },
  'find-your-study-spot': {
    title: 'Vind je studieplek',
    description: 'Kies in C200 een rustig hoekje om alleen te werken of een gedeelde tafel voor je volgende groepswerk. Campus Proximus heeft ook een koffielounge waar je kunt ontspannen, met koffie- en verkoopautomaten. De 360°-weergave toont de koffielounge, niet C200.',
    category: 'Studieruimtes',
    studentTip: 'Zoek een plek bij de ramen voor natuurlijk licht de hele dag.',
  },
  cafeteria: {
    title: 'Cafetaria',
    description: 'Ontdek de cafetaria tijdens je bezoek aan Campus Proximus.',
    category: 'Eten & drinken',
    studentTip: 'Controleer de openingsuren voor je een bezoek plant.',
  },
  'lecture-hall-a001': {
    title: 'Grote aula D080',
    description: 'D080 is de grote aula, waar de meeste grote lessen plaatsvinden.',
    category: 'Aula',
    studentTip: 'Controleer het lokaalnummer in je lesrooster voor je naar de les gaat.',
  },
  'student-services': {
    title: 'Studentenwerkruimte D220',
    description: 'De studentenwerkruimte ligt op de tweede verdieping van blok D, in lokaal D220. Je vindt er tafels, stoelen, stopcontacten, een printer-kopieerapparaat-scanner en verschillende werkhokjes om samen te werken.',
    category: 'Lokaal boeken',
    studentTip: 'Een lokaal nodig? Gebruik ‘Lokaal boeken’ op het startscherm of in je profiel.',
  },
};
