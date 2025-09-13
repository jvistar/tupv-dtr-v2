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


-- Dumping database structure for c1_cts
DROP DATABASE IF EXISTS `c1_cts`;
CREATE DATABASE IF NOT EXISTS `c1_cts` /*!40100 DEFAULT CHARACTER SET utf8mb4 */;
USE `c1_cts`;

-- Dumping structure for table c1_cts.coet_log
DROP TABLE IF EXISTS `coet_log`;
CREATE TABLE IF NOT EXISTS `coet_log` (
  `id` int(11) unsigned NOT NULL,
  `deptid` varchar(255) NOT NULL COMMENT 'fname',
  `fname` varchar(255) NOT NULL COMMENT 'lname',
  `lname` varchar(255) NOT NULL COMMENT 'mname',
  `mname` varchar(255) NOT NULL,
  `batchno` varchar(255) NOT NULL,
  `deptcode` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.coet_stud
DROP TABLE IF EXISTS `coet_stud`;
CREATE TABLE IF NOT EXISTS `coet_stud` (
  `id` int(11) unsigned NOT NULL,
  `deptid` varchar(255) NOT NULL,
  `fname` varchar(255) NOT NULL,
  `lname` varchar(255) NOT NULL,
  `mname` varchar(255) NOT NULL,
  `batchno` varchar(255) NOT NULL,
  `deptcode` varchar(255) NOT NULL,
  `sect` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.departments
DROP TABLE IF EXISTS `departments`;
CREATE TABLE IF NOT EXISTS `departments` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `dep_name` varchar(50) DEFAULT NULL,
  `dep_code` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=38 DEFAULT CHARSET=utf8mb4;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.designations
DROP TABLE IF EXISTS `designations`;
CREATE TABLE IF NOT EXISTS `designations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `alias` varchar(15) DEFAULT NULL,
  `title` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `title` (`title`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.emprec
DROP TABLE IF EXISTS `emprec`;
CREATE TABLE IF NOT EXISTS `emprec` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `idnum` varchar(15) NOT NULL,
  `fname` varchar(50) NOT NULL,
  `lname` varchar(50) NOT NULL,
  `mname` varchar(50) NOT NULL,
  `suffix` varchar(50) NOT NULL,
  `gender` varchar(10) NOT NULL,
  `age` tinyint(2) NOT NULL DEFAULT 0,
  `address` longtext NOT NULL,
  `contactno` varchar(15) NOT NULL,
  `emptype` varchar(15) NOT NULL,
  `department` int(11) NOT NULL DEFAULT 0,
  `estatus` varchar(15) NOT NULL,
  `rank` int(11) NOT NULL DEFAULT 0,
  `imgpath` varchar(255) NOT NULL,
  `has_photo` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idnum` (`idnum`),
  KEY `emptype` (`emptype`,`estatus`),
  KEY `lname` (`lname`),
  KEY `department` (`department`)
) ENGINE=InnoDB AUTO_INCREMENT=278 DEFAULT CHARSET=utf8mb4;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.emprec_original
DROP TABLE IF EXISTS `emprec_original`;
CREATE TABLE IF NOT EXISTS `emprec_original` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `idnum` varchar(15) NOT NULL,
  `fname` varchar(50) NOT NULL,
  `lname` varchar(50) NOT NULL,
  `mname` varchar(50) NOT NULL,
  `suffix` varchar(50) NOT NULL,
  `gender` varchar(10) NOT NULL,
  `age` tinyint(2) NOT NULL DEFAULT 0,
  `address` longtext NOT NULL,
  `contactno` varchar(15) NOT NULL,
  `emptype` varchar(15) NOT NULL,
  `department` varchar(100) NOT NULL,
  `estatus` varchar(15) NOT NULL,
  `rank` int(11) NOT NULL DEFAULT 0,
  `imgpath` varchar(255) NOT NULL,
  `has_photo` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `idnum` (`idnum`) USING BTREE,
  KEY `emptype` (`emptype`,`estatus`) USING BTREE,
  KEY `lname` (`lname`) USING BTREE,
  KEY `department` (`department`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=278 DEFAULT CHARSET=utf8mb4;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.logs
DROP TABLE IF EXISTS `logs`;
CREATE TABLE IF NOT EXISTS `logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `idno` varchar(15) NOT NULL,
  `office` varchar(15) NOT NULL,
  `timein_am` datetime DEFAULT NULL,
  `timeout_am` datetime DEFAULT NULL,
  `timein_pm` datetime DEFAULT NULL,
  `timeout_pm` datetime DEFAULT NULL,
  `date_log` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_updated` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idno` (`idno`,`office`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=137886 DEFAULT CHARSET=utf8;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.positions
DROP TABLE IF EXISTS `positions`;
CREATE TABLE IF NOT EXISTS `positions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(50) DEFAULT NULL,
  `assoc` varchar(50) DEFAULT NULL,
  `date_added` timestamp NULL DEFAULT current_timestamp(),
  `last_update` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `title` (`title`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.qrvisitor
DROP TABLE IF EXISTS `qrvisitor`;
CREATE TABLE IF NOT EXISTS `qrvisitor` (
  `id` int(11) NOT NULL,
  `vqrcode` varchar(255) NOT NULL COMMENT 'fname',
  `fname` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `age` varchar(255) NOT NULL,
  `address` longtext NOT NULL,
  `contactno` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.studrec
DROP TABLE IF EXISTS `studrec`;
CREATE TABLE IF NOT EXISTS `studrec` (
  `studid` varchar(15) NOT NULL,
  `fname` varchar(255) NOT NULL,
  `lname` varchar(255) NOT NULL,
  `mname` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `age` varchar(255) NOT NULL,
  `address` longtext NOT NULL,
  `course` varchar(255) NOT NULL,
  `contactno` varchar(255) NOT NULL,
  `imgpath` longtext NOT NULL,
  UNIQUE KEY `studid` (`studid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.tracer_logs
DROP TABLE IF EXISTS `tracer_logs`;
CREATE TABLE IF NOT EXISTS `tracer_logs` (
  `id` int(11) NOT NULL,
  `idno` varchar(25) NOT NULL,
  `office` varchar(25) NOT NULL,
  `time_logged` time NOT NULL,
  `date_log` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Data exporting was unselected.

-- Dumping structure for table c1_cts.users
DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `userid` int(11) NOT NULL,
  `uname` varchar(50) NOT NULL,
  `pass` longtext DEFAULT NULL,
  `level` int(1) DEFAULT 2 COMMENT '0-hrmo admin, 1-hrmo users, 2-facstaff,3-unassigned',
  `login` int(11) DEFAULT 0,
  `active` int(11) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `uname` (`uname`),
  KEY `level` (`level`),
  KEY `userid` (`userid`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4;

-- Data exporting was unselected.

-- Dumping structure for trigger c1_cts.create_user
DROP TRIGGER IF EXISTS `create_user`;
SET @OLDTMP_SQL_MODE=@@SQL_MODE, SQL_MODE='STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION';
DELIMITER //
CREATE TRIGGER `create_user` AFTER INSERT ON `emprec` FOR EACH ROW BEGIN
	INSERT INTO users(users.userid, users.uname)
	VALUES(NEW.id, NEW.idnum);
END//
DELIMITER ;
SET SQL_MODE=@OLDTMP_SQL_MODE;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
