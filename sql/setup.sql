-- StudySpot database - run this script in MySQL Workbench
CREATE DATABASE IF NOT EXISTS studyspot;
USE studyspot;

CREATE TABLE IF NOT EXISTS buildings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  location VARCHAR(100) NOT NULL,
  openTime TIME NOT NULL,
  closeTime TIME NOT NULL
);

CREATE TABLE IF NOT EXISTS rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  buildingId INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  floor INT NOT NULL,
  capacity INT NOT NULL,
  hasProjector BOOLEAN NOT NULL DEFAULT FALSE,
  hasWhiteboard BOOLEAN NOT NULL DEFAULT FALSE,
  isAvailableNow BOOLEAN NOT NULL DEFAULT TRUE,
  FOREIGN KEY (buildingId) REFERENCES buildings(id)
);

-- Sample data
INSERT INTO buildings (name, location, openTime, closeTime) VALUES
  ('Information Systems Building', 'North campus', '08:00', '21:00'),
  ('Library', 'Central campus', '08:00', '22:00'),
  ('Building 5', 'South campus', '09:00', '20:00');

INSERT INTO rooms (buildingId, name, floor, capacity, hasProjector, hasWhiteboard, isAvailableNow) VALUES
  (1, 'Room 204', 2, 4, TRUE, TRUE, TRUE),
  (1, 'Room 210', 2, 6, FALSE, TRUE, FALSE),
  (2, 'Study Room 3', 1, 6, TRUE, FALSE, TRUE),
  (2, 'Study Room 5', 1, 2, FALSE, FALSE, FALSE),
  (3, 'Room 112', 1, 8, TRUE, TRUE, TRUE);
