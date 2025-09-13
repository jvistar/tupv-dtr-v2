-- phpMyAdmin SQL Dump
-- version 5.0.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 23, 2020 at 10:21 AM
-- Server version: 10.4.11-MariaDB
-- PHP Version: 7.4.1

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `tupqr`
--

-- --------------------------------------------------------

--
-- Table structure for table `emprec`
--

CREATE TABLE `emprec` (
  `idnum` varchar(255) NOT NULL,
  `fname` varchar(255) NOT NULL,
  `lname` varchar(255) NOT NULL,
  `mname` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `age` varchar(255) NOT NULL,
  `address` longtext NOT NULL,
  `contactno` varchar(255) NOT NULL,
  `department` varchar(255) NOT NULL,
  `emptype` varchar(255) NOT NULL,
  `imgpath` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `emprec`
--

INSERT INTO `emprec` (`idnum`, `fname`, `lname`, `mname`, `gender`, `age`, `address`, `contactno`, `department`, `emptype`, `imgpath`) VALUES
('F2019-304', 'JONATHAN', 'MANDIA', 'LORCA', 'Male', '39', 'LT3 BLK29 CARMELA DE BACOLOD BACOLOD CITY', '09467685699', 'COMPUTER ENGINEERING TECHNOLOGY', 'FACULTY', 'D:\\VBNetProject\\QRProject\\FACULTY QR\\F2019-304.png'),
('STD2019-1023', 'GRACE', 'JALANDONI', 'R', 'Female', '20', 'TALISAY CITY', '4564', '', '', 'D:\\VBNetProject\\QRProject\\FACULTY QR\\STD2019-1023');

-- --------------------------------------------------------

--
-- Table structure for table `studrec`
--

CREATE TABLE `studrec` (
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

--
-- Dumping data for table `studrec`
--

INSERT INTO `studrec` (`studid`, `fname`, `lname`, `mname`, `gender`, `age`, `address`, `contactno`, `imgpath`) VALUES
('33', 'fgg', 'dfdf', 'dfdf', 'Female', '33', 'fgsf', '332', 'D:\\VBNetProject\\QRProject\\STUDENT QR\\33.png');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `emprec`
--
ALTER TABLE `emprec`
  ADD PRIMARY KEY (`idnum`);

--
-- Indexes for table `studrec`
--
ALTER TABLE `studrec`
  ADD PRIMARY KEY (`studid`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
