-- The Bliss — seed data
-- Run this AFTER schema.sql (and after you've set your own account's role to 'owner').
-- Populates the site with the original launch content so it isn't empty on day one.

insert into public.services (slug, name, tagline, description, icon_name, color, image_url, offerings, cta_label, display_order) values
('music-studio', 'Music Studio', 'Professional recording environment',
 'Echo Studio is a fully equipped recording space built for artists at every stage — from your first freestyle to your next release. Engineers on site, industry-grade gear, and a vibe that keeps the creativity flowing.',
 'Mic2', 'purple', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80',
 '["Recording","Mixing","Production","Podcast recording","Vocal sessions"]', 'Book Studio Time', 1),
('basketball', 'Basketball Court', 'Indoor basketball facility',
 'A full indoor court open for runs, leagues, and private events. Whether you''re getting reps in during open gym or grinding through youth training, the Bliss is where the game gets better.',
 'CircleDot', 'orange', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
 '["Open gym","Leagues","Tournaments","Private rentals","Youth training"]', 'Reserve the Court', 2),
('art-studio', 'Art Studio', 'Creative space for artists',
 'A dedicated studio for painters, illustrators, and mixed-media artists to create, learn, and show their work. Community projects and exhibitions turn every piece into a shared story.',
 'Palette', 'lime', 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
 '["Painting","Drawing","Workshops","Community projects","Exhibitions"]', 'Join a Workshop', 3),
('dance', 'Dance Classes', 'Multiple styles, every level',
 'From first-timers to seasoned movers, our dance program covers the styles our community loves most — with dedicated classes for kids and adults alike.',
 'Music4', 'blue', 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
 '["Hip Hop","Contemporary","Beginner classes","Kids classes","Adult classes"]', 'Find a Class', 4),
('weight-lifting', 'Weight Lifting', 'Fitness area focused on strength',
 'A no-frills, all-heart strength training space. Certified trainers, structured group workouts, and open gym hours for lifters of every experience level, including dedicated youth fitness programming.',
 'Dumbbell', 'orange', 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
 '["Personal training","Group workouts","Open gym","Youth fitness"]', 'Start Training', 5),
('mental-health', 'Mental Health Resources', 'A core focus, not an afterthought',
 'We believe creativity, sport, and community are powerful tools for mental wellness. Our support groups, workshops, and guest speaker series give people a welcoming, non-clinical space to be heard.',
 'HeartHandshake', 'lime', 'https://images.unsplash.com/photo-1489533119213-66a5cd877091?auto=format&fit=crop&w=1200&q=80',
 '["Support groups","Wellness workshops","Community discussions","Guest speakers","Local resources"]', 'Get Support', 6);

insert into public.events (slug, title, category, description, event_date, event_time, location, price, spots_total, image_url, featured, sold_out) values
('midnight-hoops-tournament', 'Midnight Hoops 3v3 Tournament', 'Basketball',
 'Late-night 3v3 run for ballers 16+. Bring a squad or get drafted courtside. DJ, concessions, and trophies for the top three teams.',
 '2026-08-08', '9:00 PM – 1:00 AM', 'The Bliss Main Court', '$20 / team member', 96,
 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80', true, false),
('bliss-sessions-open-mic', 'Bliss Sessions: Open Mic Night', 'Music',
 'Our monthly open mic for singers, rappers, poets, and musicians. Sign up at the door, first 20 acts guaranteed a slot on stage.',
 '2026-08-14', '7:00 PM – 10:00 PM', 'Echo Studio Stage', 'Free entry', 150,
 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80', true, false),
('canvas-and-culture', 'Canvas & Culture: Community Mural Day', 'Art',
 'Grab a brush and add your piece to the community mural wall. All materials provided, all skill levels welcome, family friendly.',
 '2026-08-16', '12:00 PM – 5:00 PM', 'The Bliss Art Studio', 'Free', 60,
 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1200&q=80', false, false),
('hip-hop-showcase', 'Hip Hop Showcase: Fall Preview', 'Dance',
 'Our dance crews preview fall choreography ahead of the season. Guest judges, crowd vote, and open floor freestyle after the show.',
 '2026-08-22', '6:30 PM – 9:00 PM', 'The Bliss Main Court', '$10', 200,
 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80', false, true),
('iron-circle-strength-jam', 'Iron Circle Strength Jam', 'Fitness',
 'Partner-based strength circuit for all levels. Coaches on the floor the whole time, modifications offered for every movement.',
 '2026-08-29', '10:00 AM – 12:00 PM', 'The Bliss Weight Room', '$15', 40,
 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80', false, false),
('community-cookout', 'The Bliss Community Cookout', 'Community',
 'Free food, music, and games for the whole neighborhood. Come meet the coaches, mentors, and crew behind The Bliss.',
 '2026-09-05', '2:00 PM – 6:00 PM', 'The Bliss Courtyard', 'Free', 300,
 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80', true, false),
('real-talk-circle', 'Real Talk: A Mental Health Circle', 'Mental Health',
 'A judgment-free peer support circle facilitated by a licensed counselor. Open topic, confidential, and open to anyone who needs a seat.',
 '2026-09-10', '6:00 PM – 7:30 PM', 'The Bliss Wellness Room', 'Free', 25,
 'https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=1200&q=80', false, false),
('bliss-classic-3v3-event', 'The Bliss Classic 3v3 Championship', 'Competitions',
 'Our biggest tournament of the year. Cash prizes, sponsor gear, and bragging rights for a full year. Divisions for youth, open, and women''s brackets.',
 '2026-09-19', '9:00 AM – 8:00 PM', 'The Bliss Main Court', '$40 / team member', 128,
 'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?auto=format&fit=crop&w=1200&q=80', true, false);

insert into public.competitions (slug, title, status, category, competition_date, location, prize, description, image_url) values
('bliss-classic-3v3', 'The Bliss Classic 3v3 Championship', 'open', 'Basketball', '2026-09-19', 'The Bliss Main Court',
 '$1,500 cash + sponsor gear',
 'Our flagship tournament with divisions for youth, open, and women''s brackets. Registration closes two weeks before tip-off.',
 'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?auto=format&fit=crop&w=1200&q=80'),
('bliss-battle-rap-cypher', 'Bliss Battle: Open Cypher Series', 'open', 'Music', '2026-08-30', 'Echo Studio Stage',
 '$500 + studio time package',
 'A bracket-style freestyle and written bars competition. All experience levels welcome, sign-ups close day-of until full.',
 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80'),
('canvas-clash', 'Canvas Clash: Live Paint Battle', 'upcoming', 'Art', '2026-10-11', 'The Bliss Art Studio',
 '$400 + featured gallery wall',
 'Artists paint live, head-to-head, on a timer, in front of a crowd that votes for the winner. Details drop soon.',
 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1200&q=80'),
('summer-hoops-2026', 'Summer Hoops Invitational', 'past', 'Basketball', '2026-06-14', 'The Bliss Main Court',
 '$1,000 cash', '16 teams, one champion. The Uptown Ballers took the crown in a buzzer-beater final.',
 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80');

insert into public.past_winners (event_label, winner, detail) values
('Summer Hoops Invitational 2026', 'Uptown Ballers', 'Won on a buzzer-beater three in the championship final.'),
('Bliss Battle Rap Cypher, Spring 2026', 'MC Solstice', 'Undefeated across four rounds of freestyle battles.'),
('Canvas Clash, Winter 2025', 'Jordan Vigil', 'A live mural piece that now hangs permanently in The Bliss lobby.');

insert into public.podcast_episodes (slug, number, title, description, episode_date, duration, thumbnail_url) values
('ep-12-building-a-third-place', 12, 'Building a Third Place for Albuquerque''s Youth',
 'The founders sit down to talk about why The Bliss exists, the gap it''s filling in the city, and what''s coming next.',
 '2026-07-10', '48 min', 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80'),
('ep-11-from-the-court-to-the-booth', 11, 'From the Court to the Booth',
 'A local athlete turned artist on balancing basketball, music, and mental health during a breakout year.',
 '2026-06-26', '41 min', 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80'),
('ep-10-mental-health-in-the-culture', 10, 'Mental Health in the Culture',
 'A licensed counselor joins us to break down why community spaces matter for mental wellness — and how to actually ask for help.',
 '2026-06-12', '55 min', 'https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=1200&q=80'),
('ep-09-art-as-a-way-out', 9, 'Art as a Way Out',
 'Three local artists on how painting and community projects changed the direction of their lives.',
 '2026-05-29', '37 min', 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80');

insert into public.gallery_items (category, image_url, caption) values
('Basketball', 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=900&q=80', 'Championship point at the Summer Hoops Invitational'),
('Music', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80', 'Late night session in Echo Studio'),
('Art', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=80', 'Community mural day'),
('Dance', 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80', 'Hip hop showcase rehearsal'),
('Community', 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=900&q=80', 'Neighbors at the Bliss community cookout'),
('Events', 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80', 'Open mic night crowd'),
('Basketball', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80', 'Youth training on the main court'),
('Community', 'https://images.unsplash.com/photo-1489533119213-66a5cd877091?auto=format&fit=crop&w=900&q=80', 'Real Talk mental health circle');

insert into public.testimonials (name, role, quote, avatar_url, display_order) values
('Marcus T.', 'Open Gym Regular', 'This place gave my kid somewhere to go after school that isn''t just a gym — it''s a whole community. He''s made friends here he''ll have for life.', 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&q=80', 1),
('Alicia R.', 'Echo Studio Artist', 'I recorded my first EP in Echo Studio and honestly, the environment gave me the confidence to actually finish it. Nobody made me feel like I didn''t belong.', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80', 2),
('Devon K.', 'Real Talk Circle Member', 'The mental health circle here is the only reason I started actually talking about what I was going through instead of bottling it up.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', 3),
('Priya N.', 'Parent of Dance Student', 'My daughter looks forward to hip hop class every single week. It''s the highlight of her month, not just a class on a schedule.', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80', 4);

insert into public.sponsors (name, display_order) values
('Duke City Coffee', 1),
('505 Athletics', 2),
('Sandia Federal Credit Union', 3),
('Rail Yards Media', 4),
('High Desert Print Co.', 5),
('Burque Bikes', 6);
