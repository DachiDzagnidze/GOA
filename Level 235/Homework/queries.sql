-- 1)
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT NOT NULL,
  grade INT NOT NULL
);

INSERT INTO students (name, age, grade) VALUES
  ('Nika', 20, 88),
  ('Luka', 18, 74),
  ('Ana', 22, 95),
  ('Giorgi', 19, 82),
  ('Mariam', 20, 91),
  ('Sandro', 21, 67);

SELECT * FROM students ORDER BY age ASC;

-- 2)
SELECT * FROM students ORDER BY age DESC;

-- 3)
SELECT * FROM students ORDER BY grade ASC;

-- 4)
SELECT * FROM students ORDER BY grade DESC;

-- 5)
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL
);

INSERT INTO products (name, price, quantity) VALUES
  ('Mouse', 25.00, 40),
  ('Keyboard', 75.00, 15),
  ('Monitor', 250.00, 8),
  ('USB Cable', 12.50, 100),
  ('Headphones', 95.00, 22),
  ('Webcam', 75.00, 30),
  ('Laptop Stand', 45.00, 50);

SELECT * FROM products ORDER BY price ASC;

-- 6)
SELECT * FROM products ORDER BY price DESC;

-- 7)
SELECT * FROM products ORDER BY quantity DESC;

-- 8)
CREATE TABLE IF NOT EXISTS employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  salary DECIMAL(10, 2) NOT NULL,
  department VARCHAR(100) NOT NULL
);

INSERT INTO employees (name, salary, department) VALUES
  ('Davit', 3200.00, 'IT'),
  ('Nino', 2800.00, 'HR'),
  ('Levan', 4100.00, 'IT'),
  ('Tamari', 2500.00, 'Marketing'),
  ('Irakli', 3600.00, 'Finance'),
  ('Salome', 3100.00, 'Marketing');

SELECT * FROM employees ORDER BY salary DESC;

-- 9)
SELECT * FROM employees ORDER BY name ASC;

-- 10)
SELECT * FROM employees ORDER BY name DESC;

-- 11)
SELECT * FROM students ORDER BY age ASC, grade DESC;

-- 12)
SELECT * FROM products ORDER BY price ASC, quantity DESC;

-- 13)
SELECT * FROM employees ORDER BY department ASC, salary DESC;

-- 14)
SELECT * FROM students WHERE grade > 80 ORDER BY grade DESC;

-- 15)
SELECT * FROM products WHERE price < 100 ORDER BY price ASC;
