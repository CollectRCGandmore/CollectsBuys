CREATE TABLE IF NOT EXISTS prices (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price REAL NOT NULL CHECK(price >= 0)
);
CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  notes TEXT DEFAULT '',
  quantities TEXT NOT NULL,
  estimated_total REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'Nieuw',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
INSERT OR IGNORE INTO prices (id,name,price) VALUES
('bulk','Common / Uncommon',0.02),
('rare','Rare / Holo',0.05),
('reverse','Reverse Holo',0.10),
('ex','EX',0.15),
('gx','GX',0.20),
('v','V / VMAX / VSTAR',0.25);
