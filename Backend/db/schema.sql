-- USERS TABLE
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password TEXT NOT NULL
);

-- MATCHES TABLE
CREATE TABLE matches (
  id SERIAL PRIMARY KEY,
  sport VARCHAR(50),
  league VARCHAR(50),
  team_a VARCHAR(50),
  team_b VARCHAR(50),
  start_time TIMESTAMP
);

-- FAVORITES TABLE
CREATE TABLE favorites (
  user_id INT REFERENCES users(id),
  match_id INT REFERENCES matches(id),
  PRIMARY KEY (user_id, match_id)
);
