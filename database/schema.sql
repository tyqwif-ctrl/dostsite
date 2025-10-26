CREATE DATABASE IF NOT EXISTS attractions_db;
USE attractions_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    role ENUM('user', 'moderator', 'admin') DEFAULT 'user',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE user_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    token VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE attractions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    short_description TEXT,
    address VARCHAR(500),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    category_id INT,
    price DECIMAL(10, 2),
    working_hours VARCHAR(200),
    contact_phone VARCHAR(20),
    website VARCHAR(255),
    status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
    featured BOOLEAN DEFAULT FALSE,
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE attraction_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    attraction_id INT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    is_main BOOLEAN DEFAULT FALSE,
    alt_text VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (attraction_id) REFERENCES attractions(id) ON DELETE CASCADE
);

CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    attraction_id INT NOT NULL,
    user_id INT NOT NULL,
    rating TINYINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (attraction_id) REFERENCES attractions(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Вставка тестовых данных
INSERT INTO users (username, email, password, first_name, last_name, role) VALUES 
('admin', 'admin@attractions.ru', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Администратор', 'Системы', 'admin'),
('moderator', 'moderator@attractions.ru', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Модератор', 'Команды', 'moderator'),
('user1', 'user1@attractions.ru', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Иван', 'Петров', 'user');

INSERT INTO categories (name, description, created_by) VALUES 
('Музеи', 'Художественные, исторические и научные музеи', 1),
('Парки', 'Городские парки, сады и зоны отдыха', 1),
('Архитектура', 'Исторические здания и архитектурные памятники', 1),
('Религиозные объекты', 'Храмы, соборы, мечети и другие культовые сооружения', 1),
('Природа', 'Природные достопримечательности и заповедники', 1);

INSERT INTO attractions (title, description, short_description, address, category_id, price, working_hours, status, created_by) VALUES 
('Исторический музей', 'Крупнейший национальный исторический музей с коллекцией экспонатов от древних времен до современности.', 'Национальный исторический музей с богатой коллекцией', 'ул. Историческая, 1', 1, 500.00, '10:00-18:00, выходной - понедельник', 'published', 1),
('Центральный парк', 'Популярный городской парк с озерами, фонтанами и зонами для отдыха. Идеальное место для семейного отдыха.', 'Городской парк для отдыха и прогулок', 'ул. Парковая, 15', 2, 0.00, 'круглосуточно', 'published', 1),
('Старый собор', 'Исторический собор 18 века с уникальной архитектурой и богатым внутренним убранством.', 'Архитектурный памятник 18 века', 'пл. Соборная, 5', 4, 0.00, '08:00-20:00', 'published', 1);