USE queue_app;

CREATE TABLE IF NOT EXISTS queues (
  id INT AUTO_INCREMENT PRIMARY KEY,
  queue VARCHAR(20) NOT NULL DEFAULT '',
  name_queue VARCHAR(100) NOT NULL,
  person INT NOT NULL,
  status BOOLEAN NOT NULL DEFAULT FALSE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO queues (queue, name_queue, person, status) VALUES
  ('AAA 001', 'Test', 1, TRUE),
  ('AAA 002', 'สมชาย', 3, FALSE);