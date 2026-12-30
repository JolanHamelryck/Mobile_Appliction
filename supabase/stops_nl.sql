-- Run after schema.sql. Existing RLS remains read-only for app users.
alter table public.tour_stops
  add column if not exists title_nl text,
  add column if not exists description_nl text,
  add column if not exists category_nl text,
  add column if not exists student_tip_nl text;

update public.tour_stops as stop
set title_nl = translations.title_nl,
    description_nl = translations.description_nl,
    category_nl = translations.category_nl,
    student_tip_nl = translations.student_tip_nl
from (values
  ('entrance', 'Ingang', 'Start hier je rondleiding op Campus Proximus.', 'Aankomst', 'Neem even de tijd om je te oriënteren voor je naar binnen gaat.'),
  ('library', 'Bibliotheek', 'De bibliotheek ligt op de tweede verdieping van blok D, in lokaal D230. Het is jouw plek om te focussen, een goed boek te vinden of samen aan je volgende grote idee te werken.', 'Studie & focus', 'Probeer een plaats bij het raam als je wat extra focus nodig hebt.'),
  ('find-your-study-spot', 'Vind je studieplek', 'Kies in C200 een rustig hoekje om alleen te werken of een gedeelde tafel voor je volgende groepswerk. Campus Proximus heeft ook een koffielounge waar je kunt ontspannen, met koffie- en verkoopautomaten. De 360°-weergave toont de koffielounge, niet C200.', 'Studieruimtes', 'Zoek een plek bij de ramen voor natuurlijk licht de hele dag.'),
  ('cafeteria', 'Cafetaria', 'Ontdek de cafetaria tijdens je bezoek aan Campus Proximus.', 'Eten & drinken', 'Controleer de openingsuren voor je een bezoek plant.'),
  ('lecture-hall-a001', 'Grote aula D080', 'D080 is de grote aula, waar de meeste grote lessen plaatsvinden.', 'Aula', 'Controleer het lokaalnummer in je lesrooster voor je naar de les gaat.'),
  ('student-services', 'Studentenwerkruimte D220', 'De studentenwerkruimte ligt op de tweede verdieping van blok D, in lokaal D220. Je vindt er tafels, stoelen, stopcontacten, een printer-kopieerapparaat-scanner en verschillende werkhokjes om samen te werken.', 'Lokaal boeken', 'Een lokaal nodig? Gebruik ‘Lokaal boeken’ op het startscherm of in je profiel.')
) as translations(id, title_nl, description_nl, category_nl, student_tip_nl)
where stop.id = translations.id;

update public.tour_stops
set description = 'In C200, choose a quiet corner for solo work or a shared table for your next group project. Campus Proximus also has a coffee lounge where you can relax, with coffee and vending machines. The 360° view shows the coffee lounge, not C200.'
where id = 'find-your-study-spot';

-- Set the study spot photo without overwriting a custom one.
update public.tour_stops
set image_url = '/images/Campus-C200.jpg'
where id = 'find-your-study-spot' and image_url in ('', '/images/library.png');

update public.tour_stops
set image_url = '/images/Campus-Cafetaria.jpg'
where id = 'cafeteria' and image_url = '';

-- The lecture hall stop is the main aula D080; its id is unchanged so saved progress keeps working.
update public.tour_stops
set title = 'Main aula D080',
    description = 'D080 is the main aula, where most of the big lectures take place.',
    image_url = '/images/Campus-Main-Aula.jpeg'
where id = 'lecture-hall-a001';

update public.tour_stops
set description = 'The library is on the 2nd floor of D-Block, in room D230. It is your space to focus, find a good read or work on your next big idea with classmates.',
    floor = 2
where id = 'library';

-- The former student services stop now covers the workspace and room booking; its id is unchanged.
update public.tour_stops
set title = 'Student workspace D220',
    description = 'The student workspace is on the 2nd floor of D-Block, in room D220. It has tables, chairs, power outlets, a printer-copier-scanner and several cubicles for working together.',
    category = 'Room booking',
    floor = 2,
    image_url = '/images/Campus-Booking.webp',
    student_tip = 'Need a room? Use “Book a room” on the Welcome screen or in your profile.'
where id = 'student-services';
