CREATE TABLE IF NOT EXISTS games (
  id TEXT PRIMARY KEY,
  date TEXT,
  author TEXT,
  stage TEXT,
  players INTEGER DEFAULT 0,
  data TEXT NOT NULL,
  created INTEGER,
  updated INTEGER
);
CREATE INDEX IF NOT EXISTS idx_games_created ON games(created DESC);
