-- --------------------------------------------------------
-- Host:                         ctsapi.tupvisayas.edu.ph
-- Server version:               10.3.21-MariaDB - MariaDB Server
-- Server OS:                    Linux
-- HeidiSQL Version:             11.0.0.6104
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;

-- Dumping structure for table c1_cts.studrec
DROP TABLE IF EXISTS `studrec`;
CREATE TABLE IF NOT EXISTS `studrec` (
  `studid` varchar(255) NOT NULL,
  `fname` varchar(255) NOT NULL,
  `lname` varchar(255) NOT NULL,
  `mname` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `age` varchar(255) NOT NULL,
  `address` longtext NOT NULL,
  `contactno` varchar(255) NOT NULL,
  `imgpath` longtext NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dumping data for table c1_cts.studrec: ~1 rows (approximately)
DELETE FROM `studrec`;
/*!40000 ALTER TABLE `studrec` DISABLE KEYS */;
INSERT INTO `studrec` (`studid`, `fname`, `lname`, `mname`, `gender`, `age`, `address`, `contactno`, `imgpath`) VALUES
	('TUPV-19-0650', 'ARIELA MAY', 'MAGBANUA', 'APOLLO', 'Female', '20', 'FILIPINA ST., ZONE 10, TALISAY CITY, NEGROS OCCIDENTAL', '09464573483', 'D:\\VBNetProject\\QRProject\\STUDENT QR\\TUPV-19-0650 MAGBANUA, ARIELA MAY APOLLO.png');
/*!40000 ALTER TABLE `studrec` ENABLE KEYS */;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IF(@OLD_FOREIGN_KEY_CHECKS IS NULL, 1, @OLD_FOREIGN_KEY_CHECKS) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
