-- Clear existing data
TRUNCATE TABLE favorites CASCADE;
TRUNCATE TABLE matches RESTART IDENTITY CASCADE;
TRUNCATE TABLE users RESTART IDENTITY CASCADE;

-- Users (password = "password123")
INSERT INTO users (name, email, password) VALUES
  ('Alice Captain', 'alice@example.com', '$2b$10$CwTycUXWue0Thq9StjUM0uJ8I1GtIsfRSAxEPPYU.GFbl/MEzh3Si'),
  ('Bob Striker', 'bob@example.com', '$2b$10$CwTycUXWue0Thq9StjUM0uJ8I1GtIsfRSAxEPPYU.GFbl/MEzh3Si');

-- Matches
INSERT INTO matches (sport, league, team_a, team_b, start_time) VALUES
  ('Cricket', 'IPL', 'Mumbai', 'Chennai', NOW() + INTERVAL '2 hour'),
  ('Football', 'La Liga', 'Barcelona', 'Real Madrid', NOW() + INTERVAL '5 hour'),
  ('Basketball', 'NBA', 'Lakers', 'Celtics', NOW() + INTERVAL '8 hour');

-- Favorites (user 1 likes first two matches)
INSERT INTO favorites (user_id, match_id) VALUES
  (1, 1),
  (1, 2);
