-- phpMyAdmin SQL Dump
-- version 5.1.2
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost:3306
-- Généré le : jeu. 08 juin 2023 à 07:34
-- Version du serveur : 5.7.24
-- Version de PHP : 8.0.1

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `bdd_projet_final`
--

-- --------------------------------------------------------

--
-- Structure de la table `user_made_lvls`
--

CREATE TABLE `user_made_lvls` (
  `id` int(11) NOT NULL,
  `difficulty` enum('test','easy','medium','hard') NOT NULL,
  `creator_id` int(11) NOT NULL,
  `grid` varchar(81) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Déchargement des données de la table `user_made_lvls`
--

INSERT INTO `user_made_lvls` (`id`, `difficulty`, `creator_id`, `grid`) VALUES
(1, 'easy', 1, 'BEGIG\r\nEGEFI\r\nJGEGH\r\nEHEHJ\r\nIIGED');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `user_made_lvls`
--
ALTER TABLE `user_made_lvls`
  ADD PRIMARY KEY (`id`),
  ADD KEY `creator_id` (`creator_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `user_made_lvls`
--
ALTER TABLE `user_made_lvls`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `user_made_lvls`
--
ALTER TABLE `user_made_lvls`
  ADD CONSTRAINT `user_made_lvls_ibfk_1` FOREIGN KEY (`creator_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
