-- Version the stop catalog and its seed data with the app so fallback and database content stay aligned.
create table public.tour_stops (
  id text primary key,
  "order" int not null,
  title text not null,
  description text not null,
  category text not null,
  building text not null,
  floor int not null,
  map_x numeric not null,
  map_y numeric not null,
  image_url text not null default '',
  student_tip text not null
);

alter table public.tour_stops enable row level security;

grant select on table public.tour_stops to anon, authenticated;

create policy "Tour stops are readable by everyone"
  on public.tour_stops
  for select
  to anon, authenticated
  using (true);

insert into public.tour_stops (
  id,
  "order",
  title,
  description,
  category,
  building,
  floor,
  map_x,
  map_y,
  image_url,
  student_tip
) values
  (
    'entrance',
    1,
    'Entrance',
    'Start your Campus Proximus tour here.',
    'Arrival',
    'Campus Proximus',
    0,
    200,
    560,
    '/images/campus-welcome.png',
    'Take a moment to orient yourself before heading inside.'
  ),
  (
    'library',
    2,
    'Library',
    'The library is on the 2nd floor of D-Block, in room D230. It is your space to focus, find a good read or work on your next big idea with classmates.',
    'Study & focus',
    'Campus Proximus',
    2,
    90,
    180,
    '/images/library.png',
    'Try a window seat when you need a little extra focus.'
  ),
  (
    'find-your-study-spot',
    3,
    'Find your study spot',
    'In C200, choose a quiet corner for solo work or a shared table for your next group project. Campus Proximus also has a coffee lounge where you can relax, with coffee and vending machines. The 360° view shows the coffee lounge, not C200.',
    'Study spaces',
    'Campus Proximus',
    1,
    130,
    210,
    '/images/Campus-C200.jpg',
    'Look for a spot near the windows for natural light throughout the day.'
  ),
  (
    'cafeteria',
    4,
    'Cafeteria',
    'Find the cafeteria during your visit to Campus Proximus.',
    'Food & drink',
    'Campus Proximus',
    0,
    310,
    360,
    '/images/Campus-Cafetaria.jpg',
    'Check the opening hours before planning a visit.'
  ),
  (
    'lecture-hall-a001',
    5,
    'Main aula D080',
    'D080 is the main aula, where most of the big lectures take place.',
    'Lecture hall',
    'Campus Proximus',
    0,
    130,
    420,
    '/images/Campus-Main-Aula.jpeg',
    'Check your timetable for the room number before heading to class.'
  ),
  (
    'student-services',
    6,
    'Student workspace D220',
    'The student workspace is on the 2nd floor of D-Block, in room D220. It has tables, chairs, power outlets, a printer-copier-scanner and several cubicles for working together.',
    'Room booking',
    'Campus Proximus',
    2,
    300,
    110,
    '/images/Campus-Booking.webp',
    'Need a room? Use “Book a room” on the Welcome screen or in your profile.'
  );
