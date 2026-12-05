
-- 1. STUDENTS

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50),
    age INT,
    grade INT
);

INSERT INTO students (name, age, grade) VALUES
('Giorgi', 18, 90),
('Nika', 17, 85),
('Luka', 19, 95),
('Saba', 18, 80),
('Data', 17, 88),
('Vakho', 20, 92);

SELECT COUNT(*) AS total_students
FROM students;


-- 2. PRODUCTS

CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50),
    price DECIMAL(10, 2)
);

INSERT INTO products (name, price) VALUES
('Laptop', 2500),
('Mouse', 80),
('Keyboard', 150),
('Monitor', 900),
('Headphones', 200),
('Phone', 1800),
('Tablet', 1200);

SELECT AVG(price) AS average_price
FROM products;


-- 3. MAX AND MIN

SELECT
    MAX(price) AS highest_price,
    MIN(price) AS lowest_price
FROM products;


-- 4. EMPLOYEES

CREATE TABLE employees (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50),
    salary DECIMAL(10, 2),
    department VARCHAR(50)
);

INSERT INTO employees (name, salary, department) VALUES
('Giorgi', 3000, 'IT'),
('Nika', 2500, 'HR'),
('Luka', 4000, 'IT'),
('Saba', 2200, 'Sales'),
('Data', 3500, 'IT'),
('Vakho', 2800, 'Marketing'),
('Ana', 3200, 'HR'),
('Mariam', 2600, 'Sales');

SELECT SUM(salary) AS total_salary
FROM employees;


-- 5. ORDERS

CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    customer_name VARCHAR(50),
    total_price DECIMAL(10, 2)
);

INSERT INTO orders (customer_name, total_price) VALUES
('Giorgi', 150),
('Nika', 300),
('Luka', 450),
('Saba', 200),
('Data', 550),
('Vakho', 100),
('Ana', 700),
('Mariam', 350),
('David', 250),
('Elene', 600);

SELECT
    COUNT(*) AS total_orders,
    SUM(total_price) AS total_revenue,
    AVG(total_price) AS average_order,
    MAX(total_price) AS most_expensive_order,
    MIN(total_price) AS cheapest_order
FROM orders;
