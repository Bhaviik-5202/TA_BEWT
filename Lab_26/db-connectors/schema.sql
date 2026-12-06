CREATE DATABASE IF NOT EXISTS bewt_tasks;
USE bewt_tasks;

CREATE TABLE IF NOT EXISTS `User` (
  `UserID` INT AUTO_INCREMENT PRIMARY KEY,
  `UserName` VARCHAR(100) NOT NULL UNIQUE,
  `Password` VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS `Task` (
  `TaskID` INT AUTO_INCREMENT PRIMARY KEY,
  `TaskTitle` VARCHAR(150) NOT NULL,
  `TaskDescription` TEXT,
  `IsCompleted` BOOLEAN NOT NULL DEFAULT FALSE,
  `UserID` INT NOT NULL,
  CONSTRAINT `fk_task_user` FOREIGN KEY (`UserID`) REFERENCES `User`(`UserID`) ON DELETE CASCADE
);

INSERT INTO `User` (`UserName`, `Password`) VALUES
  ('aarav', 'pass123'),
  ('diya', 'pass456')
ON DUPLICATE KEY UPDATE `UserName` = VALUES(`UserName`);

INSERT INTO `Task` (`TaskTitle`, `TaskDescription`, `IsCompleted`, `UserID`) VALUES
  ('Setup MySQL Pool', 'Connect Next.js to MySQL with mysql2', TRUE, 1),
  ('Build Search Endpoint', 'Implement search query using LIKE', FALSE, 1),
  ('Configure Postgres & MongoDB', 'Verify pg and mongodb drivers', FALSE, 2);
