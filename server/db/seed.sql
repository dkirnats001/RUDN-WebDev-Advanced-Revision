INSERT INTO users (email) VALUES ('owner@example.test');

INSERT INTO cards (title, is_done, is_urgent, owner_id)
SELECT seed.title, seed.is_done, seed.is_urgent,
       (SELECT id FROM users WHERE email = 'owner@example.test')
FROM (VALUES
  ('Спроектировать структуру доски', true, false),
  ('Подключить доску к серверу', false, true),
  ('Добавить фильтр выполненных карточек', false, false)
) AS seed(title, is_done, is_urgent);
