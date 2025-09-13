-- phpMyAdmin SQL Dump
-- version 4.4.15.10
-- https://www.phpmyadmin.net
--
-- Host: localhost
-- Generation Time: Jun 15, 2022 at 11:56 AM
-- Server version: 10.3.21-MariaDB
-- PHP Version: 5.6.40

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `c1_cts`
--

-- --------------------------------------------------------

--
-- Table structure for table `coet_log`
--

CREATE TABLE IF NOT EXISTS `coet_log` (
  `id` int(11) unsigned NOT NULL,
  `deptid` varchar(255) NOT NULL COMMENT 'fname',
  `fname` varchar(255) NOT NULL COMMENT 'lname',
  `lname` varchar(255) NOT NULL COMMENT 'mname',
  `mname` varchar(255) NOT NULL,
  `batchno` varchar(255) NOT NULL,
  `deptcode` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- Table structure for table `coet_stud`
--

CREATE TABLE IF NOT EXISTS `coet_stud` (
  `id` int(11) unsigned NOT NULL,
  `deptid` varchar(255) NOT NULL,
  `fname` varchar(255) NOT NULL,
  `lname` varchar(255) NOT NULL,
  `mname` varchar(255) NOT NULL,
  `batchno` varchar(255) NOT NULL,
  `deptcode` varchar(255) NOT NULL,
  `sect` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 ROW_FORMAT=COMPACT;

-- --------------------------------------------------------

--
-- Table structure for table `emprec`
--

CREATE TABLE IF NOT EXISTS `emprec` (
  `idnum` varchar(15) NOT NULL,
  `fname` varchar(255) NOT NULL,
  `lname` varchar(255) NOT NULL,
  `mname` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `age` varchar(255) NOT NULL,
  `address` longtext NOT NULL,
  `contactno` varchar(255) NOT NULL,
  `emptype` varchar(50) NOT NULL,
  `department` varchar(255) NOT NULL,
  `estatus` varchar(255) NOT NULL,
  `imgpath` varchar(255) NOT NULL,
  `has_photo` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `logs`
--

CREATE TABLE IF NOT EXISTS `logs` (
  `id` int(11) NOT NULL,
  `idno` varchar(15) NOT NULL,
  `office` varchar(15) NOT NULL,
  `timein_am` datetime DEFAULT NULL,
  `timeout_am` datetime DEFAULT NULL,
  `timein_pm` datetime DEFAULT NULL,
  `timeout_pm` datetime DEFAULT NULL,
  `date_log` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_updated` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Stand-in structure for view `master_files`
--
CREATE TABLE IF NOT EXISTS `master_files` (
`idnum` varchar(255)
,`lname` varchar(255)
,`fname` varchar(255)
,`mname` varchar(255)
,`gender` varchar(255)
,`age` varchar(255)
,`address` longtext
,`contactno` varchar(255)
,`department` varchar(255)
,`emptype` varchar(50)
,`photo` varchar(4)
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `master_records`
--
CREATE TABLE IF NOT EXISTS `master_records` (
`idnum` varchar(255)
,`lname` varchar(255)
,`fname` varchar(255)
,`mname` varchar(255)
,`gender` varchar(255)
,`age` varchar(255)
,`address` longtext
,`contactno` varchar(255)
,`department` varchar(255)
,`emptype` varchar(50)
,`photo` varchar(4)
);

-- --------------------------------------------------------

--
-- Table structure for table `qrvisitor`
--

CREATE TABLE IF NOT EXISTS `qrvisitor` (
  `id` int(11) NOT NULL,
  `vqrcode` varchar(255) NOT NULL COMMENT 'fname',
  `fname` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `age` varchar(255) NOT NULL,
  `address` longtext NOT NULL,
  `contactno` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `studrec`
--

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
  `imgpath` longtext NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `tracer_logs`
--

CREATE TABLE IF NOT EXISTS `tracer_logs` (
  `id` int(11) NOT NULL,
  `idno` varchar(25) NOT NULL,
  `office` varchar(25) NOT NULL,
  `time_logged` time NOT NULL,
  `date_log` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Structure for view `master_files`
--
DROP TABLE IF EXISTS `master_files`;

CREATE ALGORITHM=UNDEFINED DEFINER=`c1_cts`@`%` SQL SECURITY DEFINER VIEW `master_files` AS select `emprec`.`idnum` AS `idnum`,`emprec`.`lname` AS `lname`,`emprec`.`fname` AS `fname`,`emprec`.`mname` AS `mname`,`emprec`.`gender` AS `gender`,`emprec`.`age` AS `age`,`emprec`.`address` AS `address`,`emprec`.`contactno` AS `contactno`,`emprec`.`department` AS `department`,`emprec`.`emptype` AS `emptype`,`emprec`.`has_photo` AS `photo` from `emprec` union all select `studrec`.`studid` AS `idnum`,`studrec`.`lname` AS `lname`,`studrec`.`fname` AS `fname`,`studrec`.`mname` AS `mname`,`studrec`.`gender` AS `gender`,`studrec`.`age` AS `age`,`studrec`.`address` AS `address`,`studrec`.`contactno` AS `contactno`,'STUDENT' AS `department`,'STUDENT' AS `emptype`,'0' AS `photo` from `studrec`;

-- --------------------------------------------------------

--
-- Structure for view `master_records`
--
DROP TABLE IF EXISTS `master_records`;

CREATE ALGORITHM=UNDEFINED DEFINER=`c1_cts`@`%` SQL SECURITY DEFINER VIEW `master_records` AS select `emprec`.`idnum` AS `idnum`,`emprec`.`lname` AS `lname`,`emprec`.`fname` AS `fname`,`emprec`.`mname` AS `mname`,`emprec`.`gender` AS `gender`,`emprec`.`age` AS `age`,`emprec`.`address` AS `address`,`emprec`.`contactno` AS `contactno`,`emprec`.`department` AS `department`,`emprec`.`emptype` AS `emptype`,`emprec`.`has_photo` AS `photo` from `emprec` union all select `studrec`.`studid` AS `idnum`,`studrec`.`lname` AS `lname`,`studrec`.`fname` AS `fname`,`studrec`.`mname` AS `mname`,`studrec`.`gender` AS `gender`,`studrec`.`age` AS `age`,`studrec`.`address` AS `address`,`studrec`.`contactno` AS `contactno`,'STUDENT' AS `department`,'STUDENT' AS `emptype`,'0' AS `photo` from `studrec`;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `coet_log`
--
ALTER TABLE `coet_log`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `coet_stud`
--
ALTER TABLE `coet_stud`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `emprec`
--
ALTER TABLE `emprec`
  ADD PRIMARY KEY (`idnum`),
  ADD KEY `idnum` (`idnum`),
  ADD FULLTEXT KEY `emptype` (`emptype`);

--
-- Indexes for table `logs`
--
ALTER TABLE `logs`
  ADD PRIMARY KEY (`id`),
  ADD FULLTEXT KEY `office` (`office`,`idno`);

--
-- Indexes for table `qrvisitor`
--
ALTER TABLE `qrvisitor`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `studrec`
--
ALTER TABLE `studrec`
  ADD PRIMARY KEY (`studid`);

--
-- Indexes for table `tracer_logs`
--
ALTER TABLE `tracer_logs`
  ADD UNIQUE KEY `id` (`id`),
  ADD KEY `idno` (`idno`),
  ADD KEY `idno_2` (`idno`),
  ADD KEY `idno_3` (`idno`),
  ADD KEY `idno_4` (`idno`),
  ADD KEY `idno_5` (`idno`),
  ADD KEY `idno_6` (`idno`),
  ADD KEY `idno_7` (`idno`),
  ADD KEY `date_log` (`date_log`),
  ADD KEY `idno_8` (`idno`),
  ADD KEY `idno_9` (`idno`),
  ADD FULLTEXT KEY `office` (`office`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `coet_log`
--
ALTER TABLE `coet_log`
  MODIFY `id` int(11) unsigned NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `coet_stud`
--
ALTER TABLE `coet_stud`
  MODIFY `id` int(11) unsigned NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `logs`
--
ALTER TABLE `logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `qrvisitor`
--
ALTER TABLE `qrvisitor`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `tracer_logs`
--
ALTER TABLE `tracer_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
