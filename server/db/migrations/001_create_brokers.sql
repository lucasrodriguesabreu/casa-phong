CREATE TABLE brokers (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name          VARCHAR(120)    NOT NULL,
  username      VARCHAR(30)     NOT NULL,
  email         VARCHAR(190)    NOT NULL,
  whatsapp      VARCHAR(20)     NOT NULL,
  creci         VARCHAR(20)     NULL,
  password_hash VARCHAR(255)    NOT NULL,
  status        ENUM('active', 'suspended') NOT NULL DEFAULT 'active',
  created_at    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_brokers_username (username),
  UNIQUE KEY uq_brokers_email (email),
  UNIQUE KEY uq_brokers_whatsapp (whatsapp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
