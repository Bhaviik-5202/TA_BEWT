CREATE TABLE IF NOT EXISTS students (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  branch VARCHAR(50) NOT NULL,
  semester INT NOT NULL
);

INSERT INTO students (name, branch, semester) VALUES
  ('Aarav Patel', 'CSE', 4),
  ('Diya Shah', 'IT', 4);
