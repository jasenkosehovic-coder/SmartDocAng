/*
SQLyog Enterprise - MySQL GUI v8.1 
MySQL - 5.7.13-log : Database - SmartDoc
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;

CREATE DATABASE /*!32312 IF NOT EXISTS*/`SmartDoc` /*!40100 DEFAULT CHARACTER SET utf8 */;

USE `SmartDoc`;

/*Table structure for table `Drzave` */

DROP TABLE IF EXISTS `Drzave`;

CREATE TABLE `Drzave` (
  `Sifra` char(5) NOT NULL,
  `NazivBS` char(50) NOT NULL,
  `NazivEN` char(50) DEFAULT NULL,
  PRIMARY KEY (`Sifra`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

/*Data for the table `Drzave` */

insert  into `Drzave`(Sifra,NazivBS,NazivEN) values ('101','Albanija',NULL),('102','Austrija',NULL),('103','Belgija',NULL),('104','Bosna i Hercegovina',NULL),('105','Ceska',NULL),('106','Slovacka',NULL),('107','Bugarska',NULL),('108','Danska',NULL),('109','Francuska',NULL),('110','Grcka',NULL),('111','Holandija',NULL),('112','Hrvatska',NULL),('113','Italija',NULL),('114','Luksemburg',NULL),('115','Maðarska',NULL),('116','Makedonija',NULL),('117','Norveska',NULL),('118','Njemacka',NULL),('119','Poljska',NULL),('120','Rumunija',NULL),('121','Rusija',NULL),('122','Slovenija',NULL),('123','Srbija',NULL),('124','Spanija',NULL),('125','Svicarska',NULL),('126','Svedska',NULL),('127','Velika Britanija',NULL),('128','Crna Gora',NULL),('130','Palestina',NULL),('131','Kanada',NULL);

/*Table structure for table `JezikInterfejsa` */

DROP TABLE IF EXISTS `JezikInterfejsa`;

CREATE TABLE `JezikInterfejsa` (
  `Sifra` char(20) NOT NULL,
  `NazivBS` varchar(50) NOT NULL,
  `NazivEN` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`Sifra`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

/*Data for the table `JezikInterfejsa` */

insert  into `JezikInterfejsa`(Sifra,NazivBS,NazivEN) values ('naziv','Naziv','Name'),('imePrezime','Ime i prezime','Name and surname'),('jezik','Jezik','Language');

/*Table structure for table `Konfiguracija` */

DROP TABLE IF EXISTS `Konfiguracija`;

CREATE TABLE `Konfiguracija` (
  `Sifra` varchar(20) NOT NULL,
  `Value` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`Sifra`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

/*Data for the table `Konfiguracija` */

insert  into `Konfiguracija`(Sifra,Value) values ('NazivUstanove','JU APOTEKE SARAJEVO'),('AdresaUstanove','S. H. Muvekita 11, Sarajevo 71000'),('PDVBroj','200280090003'),('Telefon','033/722-671'),('BrojRacunaBanke','154 001 110 031 4329'),('Banka','INTESA SANPAOLO BANKA'),('Fax','033/722-671');

/*Table structure for table `Korisnici` */

DROP TABLE IF EXISTS `Korisnici`;

CREATE TABLE `Korisnici` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `ImePrezime` varchar(50) CHARACTER SET utf8 NOT NULL,
  `KorisnickoIme` varchar(20) CHARACTER SET utf8 NOT NULL,
  `Lozinka` varchar(20) CHARACTER SET utf8 NOT NULL,
  `Mail` varchar(50) CHARACTER SET utf8 DEFAULT NULL,
  `Telefon` varchar(20) CHARACTER SET utf8 DEFAULT NULL,
  `Adresa` varchar(50) CHARACTER SET utf8 DEFAULT NULL,
  `Odjel` varchar(2) CHARACTER SET utf8 DEFAULT NULL,
  `Specijalizacija` varchar(50) CHARACTER SET utf8 DEFAULT NULL,
  `Administrator` tinyint(1) NOT NULL DEFAULT '0',
  `Doktor` tinyint(1) NOT NULL DEFAULT '0',
  `Funkcija` varchar(30) CHARACTER SET utf8 DEFAULT NULL,
  `Prijavljen` tinyint(1) DEFAULT NULL,
  `ZadnjaPrijava` timestamp NULL DEFAULT NULL,
  `Slika` blob,
  `KreatorID` int(11) DEFAULT NULL,
  `ModifikatorID` int(11) DEFAULT NULL,
  `VrijemeKreiranja` datetime DEFAULT NULL,
  `VrijemeModifikacije` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`ID`),
  KEY `FK_Korisnici_ModifikatorID` (`ModifikatorID`) USING BTREE,
  KEY `FK_Korisnici` (`KreatorID`),
  KEY `FK_Korisnici3` (`Odjel`),
  CONSTRAINT `FK_Korisnici` FOREIGN KEY (`KreatorID`) REFERENCES `Korisnici` (`ID`),
  CONSTRAINT `FK_Korisnici2` FOREIGN KEY (`ModifikatorID`) REFERENCES `Korisnici` (`ID`),
  CONSTRAINT `FK_Korisnici3` FOREIGN KEY (`Odjel`) REFERENCES `Odjeli` (`Sifra`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1 CHECKSUM=1 DELAY_KEY_WRITE=1 ROW_FORMAT=DYNAMIC;

/*Data for the table `Korisnici` */

insert  into `Korisnici`(ID,ImePrezime,KorisnickoIme,Lozinka,Mail,Telefon,Adresa,Odjel,Specijalizacija,Administrator,Doktor,Funkcija,Prijavljen,ZadnjaPrijava,Slika,KreatorID,ModifikatorID,VrijemeKreiranja,VrijemeModifikacije) values (1,'Jasenko Šehović','jasa','2408','jasa2408@gmail.com','061350885','B.M. Selimovica 2B','DE','IT',1,0,'admin',NULL,NULL,NULL,NULL,NULL,NULL,'2020-05-26 00:07:15');

/*Table structure for table `NacinPlacanja` */

DROP TABLE IF EXISTS `NacinPlacanja`;

CREATE TABLE `NacinPlacanja` (
  `Sifra` varchar(3) NOT NULL,
  `NazivBS` char(30) NOT NULL,
  `NazivEN` char(30) DEFAULT NULL,
  PRIMARY KEY (`Sifra`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

/*Data for the table `NacinPlacanja` */

insert  into `NacinPlacanja`(Sifra,NazivBS,NazivEN) values ('G','Gotovina','Cash'),('K','Kartica','Card'),('V','Virman','Bank');

/*Table structure for table `Odjeli` */

DROP TABLE IF EXISTS `Odjeli`;

CREATE TABLE `Odjeli` (
  `Sifra` varchar(2) NOT NULL,
  `NazivBS` varchar(60) NOT NULL,
  `NazivEN` varchar(60) DEFAULT NULL,
  PRIMARY KEY (`Sifra`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

/*Data for the table `Odjeli` */

insert  into `Odjeli`(Sifra,NazivBS,NazivEN) values ('DE','Dermatologija','Dermatology'),('HE','Hematologija','Hematology'),('IB','Infektivne bolesti','Infectious diseases'),('IM','Interna medicina','Internal medicine'),('NG','Neurologija','Neurology'),('OR','Onkologija i radioterapije','Oncology and radiotherapy'),('PE','Pedijatrija','Pediatrics'),('PS','Psihijatrija','Psychiatry');

/*Table structure for table `PDVStope` */

DROP TABLE IF EXISTS `PDVStope`;

CREATE TABLE `PDVStope` (
  `Sifra` int(11) NOT NULL,
  `Stopa` decimal(5,2) NOT NULL,
  `Naziv` varchar(50) CHARACTER SET utf8 DEFAULT NULL,
  `Opis` varchar(50) CHARACTER SET utf8 DEFAULT NULL,
  PRIMARY KEY (`Sifra`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

/*Data for the table `PDVStope` */

insert  into `PDVStope`(Sifra,Stopa,Naziv,Opis) values (0,'0.00','Nulta stopa','K grupa'),(17,'17.00','PDV-jedinstvena stopa 17%','E grupa');

/*Table structure for table `Pacijenti` */

DROP TABLE IF EXISTS `Pacijenti`;

CREATE TABLE `Pacijenti` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `Naziv` varchar(50) CHARACTER SET utf8 NOT NULL,
  `Drzava` char(5) CHARACTER SET utf8 DEFAULT NULL,
  `Mjesto` varchar(50) CHARACTER SET utf8 DEFAULT NULL,
  `Adresa` varchar(50) CHARACTER SET utf8 DEFAULT NULL,
  `Pol` varchar(1) CHARACTER SET utf8 DEFAULT NULL,
  `DatumRodjenja` datetime DEFAULT NULL,
  `KrvnaGrupa` varchar(10) CHARACTER SET utf8 DEFAULT NULL,
  `Mail` varchar(50) DEFAULT NULL,
  `Telefon` varchar(20) CHARACTER SET utf8 DEFAULT NULL,
  `Tip` varchar(1) CHARACTER SET utf8 NOT NULL,
  `Racun` varchar(20) CHARACTER SET utf8 DEFAULT NULL,
  `PDV` varchar(13) CHARACTER SET utf8 DEFAULT NULL,
  `IDB` varchar(13) CHARACTER SET utf8 DEFAULT NULL,
  `KreatorID` int(11) DEFAULT NULL,
  `ModifikatorID` int(11) DEFAULT NULL,
  `VrijemeKreiranja` datetime DEFAULT NULL,
  `VrijemeModifikacije` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`ID`),
  KEY `FK_Komitenti_KreatorID` (`KreatorID`),
  KEY `FK_Komitenti_ModifikatorID` (`ModifikatorID`),
  KEY `FK_Pacijenti3` (`Drzava`),
  CONSTRAINT `FK_Pacijenti` FOREIGN KEY (`KreatorID`) REFERENCES `Korisnici` (`ID`),
  CONSTRAINT `FK_Pacijenti2` FOREIGN KEY (`ModifikatorID`) REFERENCES `Korisnici` (`ID`),
  CONSTRAINT `FK_Pacijenti3` FOREIGN KEY (`Drzava`) REFERENCES `Drzave` (`Sifra`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1;

/*Data for the table `Pacijenti` */

insert  into `Pacijenti`(ID,Naziv,Drzava,Mjesto,Adresa,Pol,DatumRodjenja,KrvnaGrupa,Mail,Telefon,Tip,Racun,PDV,IDB,KreatorID,ModifikatorID,VrijemeKreiranja,VrijemeModifikacije) values (1,'Meho Mehić','104','Sarajevo','nn','M','0000-00-00 00:00:00','A+','test@tt.ba','03589541','F',NULL,NULL,NULL,1,1,NULL,'2020-05-26 00:19:52'),(2,'Firma neka','104','Mostar','nn',NULL,'0000-00-00 00:00:00',NULL,'test@test.com','061586541','P','345355','43543535','2532535',NULL,NULL,NULL,'2020-05-26 00:21:07');

/*Table structure for table `Racuni` */

DROP TABLE IF EXISTS `Racuni`;

CREATE TABLE `Racuni` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `Datum` date NOT NULL,
  `Vrijednost` decimal(14,2) NOT NULL DEFAULT '0.00',
  `Iznos` decimal(14,2) NOT NULL DEFAULT '0.00',
  `Isprintan` tinyint(1) NOT NULL DEFAULT '0',
  `Storniran` tinyint(1) DEFAULT NULL,
  `Pacijent` int(11) DEFAULT NULL,
  `Popust` decimal(12,2) NOT NULL DEFAULT '0.00',
  `IznosPopusta` decimal(12,2) NOT NULL DEFAULT '0.00',
  `BrojFisk` int(11) DEFAULT NULL,
  `BrojKase` int(11) DEFAULT NULL,
  `KreatorID` int(11) DEFAULT NULL,
  `ModifikatorID` int(11) DEFAULT NULL,
  `VrijemeModifikacije` datetime DEFAULT CURRENT_TIMESTAMP,
  `VrijemeKreiranja` datetime DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `FK_Racuni_KreatorID` (`KreatorID`) USING BTREE,
  KEY `FK_Racuni_ModifikatorID` (`ModifikatorID`) USING BTREE,
  KEY `IX_Datum` (`Datum`) USING BTREE,
  KEY `IX_ID` (`ID`) USING BTREE,
  KEY `FK_Racuni` (`Pacijent`),
  CONSTRAINT `FK_Racuni` FOREIGN KEY (`Pacijent`) REFERENCES `Pacijenti` (`ID`),
  CONSTRAINT `FK_Racuni2` FOREIGN KEY (`KreatorID`) REFERENCES `Korisnici` (`ID`),
  CONSTRAINT `FK_Racuni3` FOREIGN KEY (`ModifikatorID`) REFERENCES `Korisnici` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8;

/*Data for the table `Racuni` */

insert  into `Racuni`(ID,Datum,Vrijednost,Iznos,Isprintan,Storniran,Pacijent,Popust,IznosPopusta,BrojFisk,BrojKase,KreatorID,ModifikatorID,VrijemeModifikacije,VrijemeKreiranja) values (1,'2026-05-20','100.00','117.00',1,NULL,1,'0.00','0.00',1,1,1,NULL,'2020-05-26 00:27:11',NULL);

/*Table structure for table `RacuniPlacanja` */

DROP TABLE IF EXISTS `RacuniPlacanja`;

CREATE TABLE `RacuniPlacanja` (
  `NacinPlacanje` varchar(3) NOT NULL,
  `Racun` int(11) NOT NULL,
  `Iznos` decimal(12,2) NOT NULL,
  KEY `FK_RacuniPlacanja` (`Racun`),
  KEY `FK_RacuniPlacanja2` (`NacinPlacanje`),
  CONSTRAINT `FK_RacuniPlacanja` FOREIGN KEY (`Racun`) REFERENCES `Racuni` (`ID`),
  CONSTRAINT `FK_RacuniPlacanja2` FOREIGN KEY (`NacinPlacanje`) REFERENCES `NacinPlacanja` (`Sifra`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

/*Data for the table `RacuniPlacanja` */

insert  into `RacuniPlacanja`(NacinPlacanje,Racun,Iznos) values ('G',1,'50.00'),('K',1,'50.00'),('V',1,'17.00');

/*Table structure for table `RacuniStavke` */

DROP TABLE IF EXISTS `RacuniStavke`;

CREATE TABLE `RacuniStavke` (
  `RacunID` int(11) NOT NULL,
  `RobaID` int(11) NOT NULL,
  `Kolicina` decimal(14,2) NOT NULL,
  `PDVStopa` int(11) NOT NULL,
  `Cijena` decimal(14,2) NOT NULL,
  `Vrijednost` decimal(14,2) NOT NULL,
  `Iznos` decimal(14,2) NOT NULL,
  `DoktorID` int(11) DEFAULT NULL,
  `Stornirano` tinyint(1) DEFAULT NULL,
  `Popust` decimal(10,2) NOT NULL DEFAULT '0.00',
  `IznosPopusta` decimal(12,2) NOT NULL DEFAULT '0.00',
  `KreatorID` int(11) DEFAULT NULL,
  `ModifikatorID` int(11) DEFAULT NULL,
  `VrijemeModifikacije` datetime DEFAULT CURRENT_TIMESTAMP,
  `VrijemeKreiranja` datetime DEFAULT NULL,
  KEY `FK_StavkeRacuna_RobaID` (`RobaID`) USING BTREE,
  KEY `FK_StavkeRacuna_RacunID` (`RacunID`) USING BTREE,
  KEY `FK_StavkeRacuna_KreatorID` (`KreatorID`) USING BTREE,
  KEY `FK_StavkeRacuna_ModifikatorID` (`ModifikatorID`) USING BTREE,
  KEY `FK_RacuniStavke3` (`PDVStopa`),
  KEY `FK_RacuniStavke4` (`DoktorID`),
  CONSTRAINT `FK_RacuniStavke` FOREIGN KEY (`RacunID`) REFERENCES `Racuni` (`ID`),
  CONSTRAINT `FK_RacuniStavke2` FOREIGN KEY (`RobaID`) REFERENCES `Roba` (`ID`),
  CONSTRAINT `FK_RacuniStavke3` FOREIGN KEY (`PDVStopa`) REFERENCES `PDVStope` (`Sifra`),
  CONSTRAINT `FK_RacuniStavke4` FOREIGN KEY (`DoktorID`) REFERENCES `Korisnici` (`ID`),
  CONSTRAINT `FK_RacuniStavke5` FOREIGN KEY (`KreatorID`) REFERENCES `Korisnici` (`ID`),
  CONSTRAINT `FK_RacuniStavke6` FOREIGN KEY (`ModifikatorID`) REFERENCES `Korisnici` (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

/*Data for the table `RacuniStavke` */

insert  into `RacuniStavke`(RacunID,RobaID,Kolicina,PDVStopa,Cijena,Vrijednost,Iznos,DoktorID,Stornirano,Popust,IznosPopusta,KreatorID,ModifikatorID,VrijemeModifikacije,VrijemeKreiranja) values (1,1,'2.00',17,'50.00','100.00','117.00',1,NULL,'0.00','0.00',1,NULL,'2020-05-26 00:30:07',NULL);

/*Table structure for table `Roba` */

DROP TABLE IF EXISTS `Roba`;

CREATE TABLE `Roba` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `Sifra` char(5) NOT NULL,
  `Naziv` varchar(80) NOT NULL,
  `BARCODE` char(13) DEFAULT NULL,
  `PDVStopa` int(11) NOT NULL,
  `Zaliha` decimal(12,3) DEFAULT NULL,
  `Opis` varchar(50) DEFAULT NULL,
  `Popust` decimal(10,2) NOT NULL DEFAULT '0.00',
  `FakturnaCijena` decimal(10,3) DEFAULT NULL,
  `MPC` decimal(12,2) DEFAULT NULL,
  `Mjera` varchar(10) DEFAULT NULL,
  `StopaMarze` decimal(5,2) DEFAULT NULL,
  `TipRobe` varchar(3) NOT NULL,
  `KreatorID` int(11) DEFAULT NULL,
  `ModifikatorID` int(11) DEFAULT NULL,
  `VrijemeModifikacije` datetime DEFAULT CURRENT_TIMESTAMP,
  `VrijemeKreiranja` datetime DEFAULT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `Sifra` (`Sifra`) USING BTREE,
  KEY `FK_Roba_PDVStopaID` (`PDVStopa`) USING BTREE,
  KEY `FK_Roba_MjeraID` (`Mjera`) USING BTREE,
  KEY `FK_Roba_KreatorID` (`KreatorID`) USING BTREE,
  KEY `FK_Roba_ModifikatorID` (`ModifikatorID`) USING BTREE,
  KEY `FK_Roba2` (`TipRobe`),
  CONSTRAINT `FK_Roba` FOREIGN KEY (`PDVStopa`) REFERENCES `PDVStope` (`Sifra`),
  CONSTRAINT `FK_Roba2` FOREIGN KEY (`TipRobe`) REFERENCES `TipoviRobe` (`Sifra`),
  CONSTRAINT `FK_Roba3` FOREIGN KEY (`KreatorID`) REFERENCES `Korisnici` (`ID`),
  CONSTRAINT `FK_Roba4` FOREIGN KEY (`ModifikatorID`) REFERENCES `Korisnici` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8;

/*Data for the table `Roba` */

insert  into `Roba`(ID,Sifra,Naziv,BARCODE,PDVStopa,Zaliha,Opis,Popust,FakturnaCijena,MPC,Mjera,StopaMarze,TipRobe,KreatorID,ModifikatorID,VrijemeModifikacije,VrijemeKreiranja) values (1,'12345','Tufer','22659525',17,'100.000',NULL,'0.00','1.200','2.20','kom','25.00','RO',NULL,NULL,'2020-05-26 00:22:24',NULL),(2,'98745','Pregled',NULL,0,NULL,NULL,'0.00',NULL,'50.00','kom',NULL,'US',NULL,NULL,'2020-05-26 00:23:44',NULL);

/*Table structure for table `TipoviRobe` */

DROP TABLE IF EXISTS `TipoviRobe`;

CREATE TABLE `TipoviRobe` (
  `Sifra` char(3) NOT NULL,
  `NazivBS` varchar(50) NOT NULL,
  `NazivEN` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`Sifra`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

/*Data for the table `TipoviRobe` */

insert  into `TipoviRobe`(Sifra,NazivBS,NazivEN) values ('LI','Lijek','Drug'),('MA','Materijal','Material'),('RO','Roba','Goods'),('US','Usluga','Service');

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
