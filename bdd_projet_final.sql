-- phpMyAdmin SQL Dump
-- version 5.1.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jun 09, 2023 at 10:58 AM
-- Server version: 5.7.24
-- PHP Version: 8.0.1

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `bdd_projet_final`
--

-- --------------------------------------------------------

--
-- Table structure for table `user_made_lvls`
--

CREATE TABLE `user_made_lvls` (
  `id` int(11) NOT NULL,
  `difficulty` enum('test','easy','medium','hard') NOT NULL,
  `creator_id` int(11) NOT NULL,
  `grid` varchar(81) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Dumping data for table `user_made_lvls`
--

INSERT INTO `user_made_lvls` (`id`, `difficulty`, `creator_id`, `grid`) VALUES
(1, 'easy', 1, 'BEGIG\r\nEGEFI\r\nJGEGH\r\nEHEHJ\r\nIIGED'),
(2, 'easy', 2, 'AIIGEIGEFGIFJGEEIJHEHGHFB'),
(3, 'easy', 2, 'AIIHIHGHJHGGIIGGGHGGGHHIC'),
(4, 'medium', 2, 'AHIGGGGGJGEIGGFFGEGEIFGFGFGFGHEHEIFFFGFGGJGFFGEEE'),
(5, 'medium', 2, 'HEEEEIGFGHEIFFGGFGGJFGGGIFHIFFGFFFFFGFGEJFGFFFGGG'),
(6, 'medium', 2, 'AGFFGFGFGGGGGFGFGFGFFGFGFGGGFFGFFFGGGGGFFGGGFFFGG'),
(7, 'hard', 2, 'HIGGGGGGGGGIGGGGGGGGGIHIGGGGGGGJGIGGGGGGIHJGGGGGGGGIGGGGGGGHJGGGGGGGGIHIGGGGGGGJB'),
(8, 'hard', 2, 'AGFFFGFFGGGFGFFFFFFFFFFGFFFFGFGGFGFFGFFFGFGGGFFFFGFFFGFGFFGGFGGFGFGFFGFFGFGGFGGFC'),
(9, 'medium', 2, 'AGFGGFGFFFGFFGGGFFGFGGFFGGFGFGGFGGFFFFGFFJGGGFFFG'),
(10, 'hard', 2, 'AGGGFFFGFFFFFFFGGGFFFFGGGGFGGGGFFGFFFGFFFGGFGFFFGFGFFGGFFGFFFGFGGFFGGFFGFFFGGGFFB');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `user_made_lvls`
--
ALTER TABLE `user_made_lvls`
  ADD PRIMARY KEY (`id`),
  ADD KEY `creator_id` (`creator_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `user_made_lvls`
--
ALTER TABLE `user_made_lvls`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `user_made_lvls`
--
ALTER TABLE `user_made_lvls`
  ADD CONSTRAINT `user_made_lvls_ibfk_1` FOREIGN KEY (`creator_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
