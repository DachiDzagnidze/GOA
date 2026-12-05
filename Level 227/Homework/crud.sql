-- 1) რა არის CRUD?
-- CRUD არის მონაცემთა ბაზასთან მუშაობის 4 ძირითადი ოპერაცია:
-- C - Create (შექმნა / დამატება -> INSERT)
-- R - Read   (წაკითხვა / ნახვა -> SELECT)
-- U - Update (განახლება / შეცვლა -> UPDATE)
-- D - Delete (წაშლა -> DELETE)

-- 2) Create — 3 მომხმარებლის დამატება
INSERT INTO users (name, age) VALUES
  ('Nika', 20),
  ('Luka', 17),
  ('Ana', 22);

-- 3) Read — მონაცემების წაკითხვა
-- ყველა მომხმარებელი
SELECT * FROM users;

-- მხოლოდ სახელები
SELECT name FROM users;

-- 18 წელზე უფროსი მომხმარებლები
SELECT * FROM users WHERE age > 18;

-- 4) Update — მონაცემების განახლება
UPDATE users
SET name = 'Giorgi', age = 25
WHERE id = 1;

-- 5) Delete — მონაცემების წაშლა id-ის მიხედვით
DELETE FROM users
WHERE id = 2;

-- საბოლოო შედეგის შემოწმება
SELECT * FROM users;
