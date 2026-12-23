-- adnannazir.com: MySQL 8 / MariaDB 10.6+
-- Import with Hostinger hPanel > Databases > phpMyAdmin > Import.
--
-- REQUIRED TODAY: contact_submissions.
-- Everything after it is prepared for a future admin area. The site's content
-- currently lives in /data/*.ts and is compiled into static pages.

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS contact_submissions (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(160)  NOT NULL,
  email       VARCHAR(160)  NOT NULL,
  topic       VARCHAR(60)   NOT NULL,
  message     TEXT          NOT NULL,
  ip_hash     CHAR(64)      NOT NULL,
  status      ENUM('new','read','replied','archived') NOT NULL DEFAULT 'new',
  created_at  DATETIME      NOT NULL,
  KEY idx_rate (ip_hash, created_at),
  KEY idx_inbox (status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- optional, not used by the current build ----------

CREATE TABLE IF NOT EXISTS project_categories (
  id    INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  slug  VARCHAR(80)  NOT NULL UNIQUE,
  name  VARCHAR(120) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS projects (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  category_id  INT UNSIGNED NULL,
  slug         VARCHAR(120) NOT NULL UNIQUE,
  name         VARCHAR(160) NOT NULL,
  state        ENUM('live','in_development','working_build','concept') NOT NULL,
  line         VARCHAR(255) NOT NULL,
  summary      TEXT NOT NULL,
  body         JSON NULL,
  link_url     VARCHAR(255) NULL,
  sort_order   SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  published_at DATETIME NULL,
  updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_order (published_at, sort_order),
  CONSTRAINT fk_project_category FOREIGN KEY (category_id) REFERENCES project_categories (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS experiences (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(160) NOT NULL,
  body        TEXT NOT NULL,
  started_on  DATE NULL,
  ended_on    DATE NULL,
  sort_order  SMALLINT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS skills (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(120) NOT NULL UNIQUE,
  area        VARCHAR(80)  NOT NULL,
  sort_order  SMALLINT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS articles (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  slug         VARCHAR(160) NOT NULL UNIQUE,
  title        VARCHAR(200) NOT NULL,
  summary      VARCHAR(400) NOT NULL,
  body         MEDIUMTEXT NOT NULL,
  published_at DATETIME NULL,
  updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_published (published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS site_settings (
  name        VARCHAR(80) NOT NULL PRIMARY KEY,
  value       TEXT NOT NULL,
  updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
