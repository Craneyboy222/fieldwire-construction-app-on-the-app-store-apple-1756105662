
export const migrations = [
  `CREATE TABLE IF NOT EXISTS Users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS Projects (
    id SERIAL PRIMARY KEY,
    userId INTEGER REFERENCES Users(id),
    name VARCHAR(100),
    description TEXT,
    startDate DATE,
    endDate DATE
  );`,
  // Add more table migrations here
];
