-- Updates only the six sample stops' floor and schematic map positions.
-- Back up any custom floor or coordinate values before running this on existing data.
update public.tour_stops set floor = 0, map_x = 200, map_y = 490 where id = 'entrance';
update public.tour_stops set floor = 2, map_x = 96, map_y = 178 where id = 'library';
update public.tour_stops set floor = 1, map_x = 96, map_y = 178 where id = 'find-your-study-spot';
update public.tour_stops set floor = 1, map_x = 304, map_y = 178 where id = 'cafeteria';
update public.tour_stops set floor = 0, map_x = 96, map_y = 178 where id = 'lecture-hall-a001';
update public.tour_stops set floor = 2, map_x = 304, map_y = 178 where id = 'student-services';
