
-- 1. USERS
DROP TABLE IF EXISTS users;
CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT NOT NULL, email TEXT NOT NULL);
INSERT INTO users (username, email) VALUES ('Gio', 'gio@gmail.com');
INSERT INTO users (username, email) VALUES ('Nika', 'nika@gmail.com');
INSERT INTO users (username, email) VALUES ('Luka', 'luka@gmail.com');
SELECT * FROM users;

-- 2. PRODUCTS
DROP TABLE IF EXISTS products;
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price REAL CHECK(price > 0));
INSERT INTO products (name, price) VALUES ('Keyboard', 150);
INSERT INTO products (name, price) VALUES ('Mouse', 80);
INSERT INTO products (name, price) VALUES ('Monitor', 500);
SELECT * FROM products;

-- 3. EMPLOYEES
DROP TABLE IF EXISTS employees;
CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE);
INSERT INTO employees (name, email) VALUES ('Giorgi', 'giorgi@gmail.com');
INSERT INTO employees (name, email) VALUES ('Nika', 'nika@gmail.com');
INSERT INTO employees (name, email) VALUES ('Luka', 'luka@gmail.com');
SELECT * FROM employees;

-- 4. ORDERS
DROP TABLE IF EXISTS orders;
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_name TEXT NOT NULL, status TEXT DEFAULT 'pending');
INSERT INTO orders (customer_name, status) VALUES ('Gio', 'completed');
INSERT INTO orders (customer_name, status) VALUES ('Nika', 'cancelled');
INSERT INTO orders (customer_name) VALUES ('Luka');
SELECT * FROM orders;

-- 5. CARS
DROP TABLE IF EXISTS cars;
CREATE TABLE cars (id INTEGER PRIMARY KEY, brand TEXT NOT NULL, year INTEGER);
INSERT INTO cars (brand, year) VALUES ('BMW', 2022);
INSERT INTO cars (brand, year) VALUES ('Mercedes', 2023);
INSERT INTO cars (brand, year) VALUES ('Audi', 2024);
SELECT * FROM cars;

-- 6. UNION
DROP TABLE IF EXISTS school_students;
DROP TABLE IF EXISTS course_students;
CREATE TABLE school_students (name TEXT NOT NULL);
CREATE TABLE course_students (name TEXT NOT NULL);
INSERT INTO school_students VALUES ('Gio');
INSERT INTO school_students VALUES ('Nika');
INSERT INTO school_students VALUES ('Luka');
INSERT INTO course_students VALUES ('Gio');
INSERT INTO course_students VALUES ('Ana');
INSERT INTO course_students VALUES ('Nika');
SELECT name FROM school_students UNION SELECT name FROM course_students;

-- 7. UNION ALL
DROP TABLE IF EXISTS action_movies;
DROP TABLE IF EXISTS comedy_movies;
CREATE TABLE action_movies (name TEXT NOT NULL);
CREATE TABLE comedy_movies (name TEXT NOT NULL);
INSERT INTO action_movies VALUES ('John Wick');
INSERT INTO action_movies VALUES ('The Dark Knight');
INSERT INTO action_movies VALUES ('Deadpool');
INSERT INTO comedy_movies VALUES ('Deadpool');
INSERT INTO comedy_movies VALUES ('The Mask');
INSERT INTO comedy_movies VALUES ('Home Alone');
SELECT name FROM action_movies UNION ALL SELECT name FROM comedy_movies;
