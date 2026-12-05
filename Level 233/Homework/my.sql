
-- 1. 
CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    title TEXT,
    price REAL
);

INSERT INTO products (title, price) VALUES
('Apple', 5),
('AirPods', 150),
('Asus Laptop', 900),
('Monitor', 250),
('Charger', 30),
('iPhone', 1000),
('Headphone', 120),
('Speaker', 80);

-- 1. 
SELECT * FROM products
WHERE title LIKE 'A%';

-- 2. 
SELECT * FROM products
WHERE title LIKE '%r';

-- 3. 
SELECT * FROM products
WHERE title LIKE '%phone%';


-- 4. 
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name TEXT,
    email TEXT
);

INSERT INTO users (name, email) VALUES
('Giorgi', 'giorgi@gmail.com'),
('Nika', 'nika@yahoo.com'),
('Giga', 'giga@gmail.com'),
('Ana', 'ana@gmail.com'),
('Luka', 'luka@outlook.com'),
('Gabo', 'gabo@gmail.com'),
('Mari', 'mari@yahoo.com'),
('Dato', 'dato@gmail.com');

-- 4. 
SELECT * FROM users
WHERE email LIKE '%@gmail.com';

-- 5. 
SELECT * FROM users
WHERE name LIKE 'G%';


-- 6. 
CREATE TABLE movies (
    id INTEGER PRIMARY KEY,
    title TEXT,
    genre TEXT
);

INSERT INTO movies (title, genre) VALUES
('Love Actually', 'Romance'),
('The Notebook', 'Romance'),
('Love Story', 'Drama'),
('John Wick', 'Action'),
('Avengers', 'Action Adventure'),
('Titanic', 'Romance'),
('Crazy Love', 'Comedy'),
('Gladiator', 'Action Drama'),
('Inception', 'Sci-Fi'),
('True Love', 'Drama');

-- 6. 
SELECT * FROM movies
WHERE title LIKE '%Love%';

-- 7. 
SELECT * FROM movies
WHERE genre LIKE 'Action%';


-- 8.
CREATE TABLE employees (
    id INTEGER PRIMARY KEY,
    name TEXT,
    position TEXT
);

INSERT INTO employees (name, position) VALUES
('Giorgi', 'Project Manager'),
('Nika', 'Developer'),
('Ana', 'HR Manager'),
('Luka', 'Designer'),
('Mari', 'Sales Manager'),
('Dato', 'Tester'),
('Giga', 'Product Manager'),
('Saba', 'Developer');

-- 8. პოზიცია შეიცავს Manager-ს
SELECT * FROM employees
WHERE position LIKE '%Manager%';
