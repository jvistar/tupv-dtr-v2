-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               10.4.13-MariaDB - mariadb.org binary distribution
-- Server OS:                    Win64
-- HeidiSQL Version:             11.3.0.6295
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

-- Dumping structure for view c1_cts.dtr_printing_incharges
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `dtr_printing_incharges` (
	`id` INT(11) NOT NULL,
	`idnum` VARCHAR(15) NOT NULL COLLATE 'utf8mb4_general_ci',
	`lname` VARCHAR(50) NOT NULL COLLATE 'utf8mb4_general_ci',
	`fname` VARCHAR(50) NOT NULL COLLATE 'utf8mb4_general_ci',
	`mname` VARCHAR(50) NULL COLLATE 'utf8mb4_general_ci',
	`dep_code` VARCHAR(50) NULL COLLATE 'utf8mb4_general_ci',
	`dep_name` VARCHAR(100) NULL COLLATE 'utf8mb4_general_ci'
) ENGINE=MyISAM;

-- Dumping structure for view c1_cts.dtr_printing_incharges
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `dtr_printing_incharges`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `dtr_printing_incharges` AS select `dtr_printing`.`id` AS `id`,`emprec`.`idnum` AS `idnum`,`emprec`.`lname` AS `lname`,`emprec`.`fname` AS `fname`,`emprec`.`mname` AS `mname`,`departments`.`dep_code` AS `dep_code`,`departments`.`dep_name` AS `dep_name` from ((`emprec` join `dtr_printing` on(find_in_set(`emprec`.`idnum`,`dtr_printing`.`personnel_ids`))) join `departments` on(find_in_set(`departments`.`id`,`dtr_printing`.`departments_ids`)));

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
