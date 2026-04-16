CREATE DATABASE IF NOT EXISTS school_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE school_platform;

CREATE TABLE IF NOT EXISTS utilisateur (
  idUtilisateur INT NOT NULL AUTO_INCREMENT,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  mot_de_passe VARCHAR(255) NOT NULL,
  role ENUM('etudiant','enseignant','admin') NOT NULL DEFAULT 'etudiant',
  date_inscription DATE NOT NULL,
  PRIMARY KEY (idUtilisateur)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS etudiant (
  idEtudiant INT NOT NULL AUTO_INCREMENT,
  niveau VARCHAR(45),
  idUtilisateur INT NOT NULL,
  PRIMARY KEY (idEtudiant),
  INDEX fk_etudiant_utilisateur_idx (idUtilisateur),
  CONSTRAINT fk_etudiant_utilisateur FOREIGN KEY (idUtilisateur)
    REFERENCES utilisateur(idUtilisateur)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS enseignant (
  idEnseignant INT NOT NULL AUTO_INCREMENT,
  specialite VARCHAR(100) NOT NULL,
  bio TEXT,
  idUtilisateur INT NOT NULL,
  PRIMARY KEY (idEnseignant),
  INDEX fk_enseignant_utilisateur_idx (idUtilisateur),
  CONSTRAINT fk_enseignant_utilisateur FOREIGN KEY (idUtilisateur)
    REFERENCES utilisateur(idUtilisateur)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS cours (
  idCours INT NOT NULL AUTO_INCREMENT,
  titre VARCHAR(100) NOT NULL,
  description TEXT,
  niveau VARCHAR(45),
  prix DECIMAL(10,2) NOT NULL DEFAULT 0,
  date_creation DATE NOT NULL,
  idEnseignant INT NOT NULL,
  PRIMARY KEY (idCours),
  INDEX fk_cours_enseignant_idx (idEnseignant),
  CONSTRAINT fk_cours_enseignant FOREIGN KEY (idEnseignant)
    REFERENCES enseignant(idEnseignant)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS lecon (
  idLecon INT NOT NULL AUTO_INCREMENT,
  titre VARCHAR(100) NOT NULL,
  contenu TEXT NOT NULL,
  ordre INT NOT NULL,
  idCours INT NOT NULL,
  PRIMARY KEY (idLecon),
  INDEX fk_lecon_cours_idx (idCours),
  CONSTRAINT fk_lecon_cours FOREIGN KEY (idCours)
    REFERENCES cours(idCours)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS ressource (
  idRessource INT NOT NULL AUTO_INCREMENT,
  type VARCHAR(45) NOT NULL,
  url VARCHAR(255) NOT NULL,
  idLecon INT NOT NULL,
  PRIMARY KEY (idRessource),
  INDEX fk_ressource_lecon_idx (idLecon),
  CONSTRAINT fk_ressource_lecon FOREIGN KEY (idLecon)
    REFERENCES lecon(idLecon)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS inscription (
  idInscription INT NOT NULL AUTO_INCREMENT,
  date_inscription DATE NOT NULL,
  statut VARCHAR(45) NOT NULL,
  idCours INT NOT NULL,
  idEtudiant INT NOT NULL,
  PRIMARY KEY (idInscription),
  UNIQUE KEY uq_cours_etudiant (idCours, idEtudiant),
  INDEX fk_inscription_cours_idx (idCours),
  INDEX fk_inscription_etudiant_idx (idEtudiant),
  CONSTRAINT fk_inscription_cours FOREIGN KEY (idCours)
    REFERENCES cours(idCours)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_inscription_etudiant FOREIGN KEY (idEtudiant)
    REFERENCES etudiant(idEtudiant)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS paiement (
  idPaiement INT NOT NULL AUTO_INCREMENT,
  montant DECIMAL(10,2) NOT NULL,
  methode_paiement VARCHAR(45) NOT NULL,
  statut VARCHAR(45) NOT NULL,
  idInscription INT NOT NULL,
  PRIMARY KEY (idPaiement),
  INDEX fk_paiement_inscription_idx (idInscription),
  CONSTRAINT fk_paiement_inscription FOREIGN KEY (idInscription)
    REFERENCES inscription(idInscription)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS recommandation (
  idRecommandation INT NOT NULL AUTO_INCREMENT,
  raison VARCHAR(255) NOT NULL,
  description TEXT,
  date_creation DATE NOT NULL,
  idEnseignant INT NOT NULL,
  PRIMARY KEY (idRecommandation),
  INDEX fk_recommandation_enseignant_idx (idEnseignant),
  CONSTRAINT fk_recommandation_enseignant FOREIGN KEY (idEnseignant)
    REFERENCES enseignant(idEnseignant)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS quiz (
  idQuiz INT NOT NULL AUTO_INCREMENT,
  titre VARCHAR(100) NOT NULL,
  score_minimum INT NOT NULL,
  idLecon INT NOT NULL,
  PRIMARY KEY (idQuiz),
  INDEX fk_quiz_lecon_idx (idLecon),
  CONSTRAINT fk_quiz_lecon FOREIGN KEY (idLecon)
    REFERENCES lecon(idLecon)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;
