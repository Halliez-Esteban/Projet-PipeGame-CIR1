-- phpMyAdmin SQL Dump
-- version 5.1.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jun 08, 2023 at 09:05 AM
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
-- Table structure for table `levels`
--

CREATE TABLE `levels` (
  `lvl_id` int(11) NOT NULL,
  `difficulty` enum('test','easy','medium','hard') NOT NULL,
  `grid` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Dumping data for table `levels`
--

INSERT INTO `levels` (`lvl_id`, `difficulty`, `grid`) VALUES
(1, 'easy', 'BEGIG\r\nEGEFI\r\nJGEGH\r\nEHEHJ\r\nIIGED'),
(2, 'medium', 'AEFJEIJ\r\nEJEJIGJ\r\nIFGEFFI\r\nEEFGFEH\r\nGGFEHFG\r\nFEJEFEE\r\nIEGEHJC'),
(3, 'hard', 'AHFFGFFFI\r\nFEIFEFFEJ\r\nEFFHEFJFE\r\nEFEFGFEEF\r\nHHFEFIEFJ\r\nFEFHEEFFG\r\nEIFFEJEEI\r\nEEGHJFEEE\r\nGFEHEEJFC');

-- --------------------------------------------------------

--
-- Table structure for table `scores`
--

CREATE TABLE `scores` (
  `entry` int(11) NOT NULL,
  `score` int(11) NOT NULL,
  `lvl` int(11) NOT NULL,
  `user` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `passwd` varchar(64) NOT NULL,
  `last_lvl_reached` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `passwd`, `last_lvl_reached`) VALUES
(1, 'Admin', '$2y$10$1.hyOYc3pHNu9Gz95jOwCu9h4gVIdIdc7Nwt9.qoE0udYthaCFRo6', 1);

-- --------------------------------------------------------

--
-- Table structure for table `user_made_lvls`
--

CREATE TABLE `user_made_lvls` (
  `id` int(11) NOT NULL,
  `difficulty` enum('test','easy','medium','hard') NOT NULL,
  `creator_id` int(11) NOT NULL,
  `grid` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `levels`
--
ALTER TABLE `levels`
  ADD PRIMARY KEY (`lvl_id`);

--
-- Indexes for table `scores`
--
ALTER TABLE `scores`
  ADD PRIMARY KEY (`entry`),
  ADD KEY `user` (`user`),
  ADD KEY `lvl` (`lvl`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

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
-- AUTO_INCREMENT for table `levels`
--
ALTER TABLE `levels`
  MODIFY `lvl_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `scores`
--
ALTER TABLE `scores`
  MODIFY `entry` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `user_made_lvls`
--
ALTER TABLE `user_made_lvls`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `scores`
--
ALTER TABLE `scores`
  ADD CONSTRAINT `scores_ibfk_1` FOREIGN KEY (`user`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `scores_ibfk_2` FOREIGN KEY (`lvl`) REFERENCES `levels` (`lvl_id`);

--
-- Constraints for table `user_made_lvls`
--
ALTER TABLE `user_made_lvls`
  ADD CONSTRAINT `user_made_lvls_ibfk_1` FOREIGN KEY (`creator_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
