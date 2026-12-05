-- 1) CRUD
-- C = Create
-- R = Read
-- U = Update
-- D = Delete


-- 2) Create 

INSERT INTO users (name, age)
VALUES
    ('Giorgi', 20),
    ('Nika', 17),
    ('Luka', 25);


-- 3) Read 

SELECT *
FROM users;

SELECT name
FROM users;

SELECT *
FROM users
WHERE age > 18;


-- 4) Update 

UPDATE users
SET name = 'Data',
    age = 22
WHERE id = 1;


-- 5) Delete 
nbvcxz\76`
DELETE FROM users
WHERE id = 2;


SELECT *
FROM users;