CREATE DATABASE IF NOT EXISTS olympia_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE olympia_db;

CREATE TABLE IF NOT EXISTS usuarios (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    nombre   VARCHAR(100) NOT NULL,
    correo   VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS pizzas (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100)   NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    imagen TEXT           NOT NULL
);

CREATE TABLE IF NOT EXISTS carrito (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    usuario         VARCHAR(150)   NOT NULL,
    pizza_id        INT            NOT NULL,
    nombre          VARCHAR(100)   NOT NULL,
    precio          DECIMAL(10, 2) NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    cantidad        INT            NOT NULL DEFAULT 1,
    imagen          TEXT           NOT NULL
);

CREATE TABLE IF NOT EXISTS pedidos (
    id      INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(150)   NOT NULL,
    total   DECIMAL(10, 2) NOT NULL,
    estado  VARCHAR(50)    NOT NULL DEFAULT 'Confirmación',
    fecha   TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pedido_detalle (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id INT            NOT NULL,
    pizza_id  INT            NOT NULL,
    nombre    VARCHAR(100)   NOT NULL,
    cantidad  INT            NOT NULL,
    precio    DECIMAL(10, 2) NOT NULL,
    imagen    TEXT           NOT NULL
);

INSERT INTO pizzas (nombre, precio, imagen) VALUES
  ('Pepperoni',        250.00, 'https://www.sortirambnens.com/wp-content/uploads/2019/02/pizza-de-peperoni.jpg'),
  ('Hawaiana',         250.00, 'https://th.bing.com/th/id/R.d146926820118386c3987b97b8ca89c3?rik=k0zLWssCH%2bTFIw&pid=ImgRaw&r=0'),
  ('Vegetariana',      330.00, 'https://www.silviocicchi.com/pizzachef/wp-content/uploads/2015/02/v2-1024x576.jpg'),
  ('Cuatro Quesos',    240.00, 'https://www.novachef.es/media/images/pizza-cuatro-quesos.jpg'),
  ('Mexicana',         300.00, 'https://www.gastrolabweb.com/u/fotografias/m/2021/2/9/f1280x720-8328_140003_5050.jpg'),
  ('BBQ Chicken',      380.00, 'https://therecipemingle.com/wp-content/uploads/2025/04/salah_pu8659_BBQ_Chicken_Pizza_a_cheesy_smoky_and_slightly_ta_1d207187-119f-4bb2-8a86-42110ea48c6f_2.png'),
  ('Margherita',       270.00, 'https://blog.swiggy.com/wp-content/uploads/2025/02/Image-2-Margherita-Pizza-modern-1024x538.webp'),
  ('Carnes Frías',     285.00, 'https://th.bing.com/th/id/R.e7abc3af76f978c043a54eb78361922f?rik=ezpk1k4TpYSttw&riu=http%3a%2f%2fcdn.shopify.com%2fs%2ffiles%2f1%2f0258%2f1512%2f2017%2fproducts%2fCarnes_Frias_1200x1200.jpg%3fv%3d1568050809'),
  ('Especial Olympia', 400.00, 'https://tse2.mm.bing.net/th/id/OIP.xdu8q1bZKSSjRJHX4vJHGwHaEo');
