-- ==========================================
-- SCRIPT DE INICIALIZAÇÃO - VIBEK STORE
-- ==========================================

-- 1. Criação do Banco de Dados
CREATE DATABASE IF NOT EXISTS vibek;
USE vibek;

-- 2. Tabela de Usuários (Preparada para senhas com hash)
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabela de Produtos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    imagem VARCHAR(255),
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Inserção de Produtos Iniciais (Catálogo VibeK)
INSERT INTO produtos (nome, preco, imagem) VALUES
('Camiseta Oversized Minimalista Branca', 119.90, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80'),
('Jaqueta Puffer VK Black', 429.00, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80'),
('Calça Cargo Techwear', 299.90, 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80'),
('Sneaker Urban Pro', 499.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80'),
('Moletom Essential Canguru', 249.50, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80'),
('Shoulder Bag Couro Sintético', 159.00, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=80'),
('Camiseta Estampa Gráfica VK', 139.90, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=500&q=80'),
('Boné Dad Hat Classic', 89.90, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=500&q=80'),
('Calça Jogger Moletom', 199.90, 'https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&w=500&q=80'),
('Gorro de Lã Premium', 79.90, 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=500&q=80'),
('Tênis Runner Esportivo', 389.00, 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80'),
('Jaqueta Corta-Vento Refletiva', 359.00, 'https://images.unsplash.com/photo-1509539662397-116cb90542f1?auto=format&fit=crop&w=500&q=80'),
('Camiseta Manga Longa Canelada', 149.90, 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=500&q=80'),
('Óculos de Sol Vintage', 199.00, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80'),
('Bermuda Moletom Confort', 129.50, 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=500&q=80'),
('Meias Cano Alto VK (Pack com 3)', 59.90, 'https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&w=500&q=80'),
('Calça Jeans Reta Estonada', 279.90, 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80'),
('Jaqueta Jeans Denim', 319.90, 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=500&q=80'),
('Tênis Casual Court Branco', 349.90, 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=500&q=80'),
('Mochila Urbana Resistente', 289.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80'),
('Cardigan Tricot Pesado', 229.90, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=500&q=80'),
('Bermuda Sarja Bege', 169.90, 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=500&q=80'),
('Polo Clássica Piquet', 159.00, 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=500&q=80'),
('Carteira Slim Couro', 99.90, 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=500&q=80'),
('Relógio Analógico Minimal', 450.00, 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=500&q=80');