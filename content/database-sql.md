---
title: "Database Relasional dengan SQL"
category: "Database"
description: "Menguasai konsep database relasional dan query SQL dasar hingga lanjutan"
order: 3
duration: "25 menit"
date: "2025-01-17"
---

# Database Relasional dengan SQL

## Pengenalan Database

Database adalah kumpulan data yang terorganisir yang dapat diakses, dikelola, dan diperbarui dengan mudah.

## RDBMS (Relational Database Management System)

RDBMS populer:
- MySQL
- PostgreSQL
- Oracle
- SQL Server
- SQLite

## Konsep Dasar

### Primary Key

Primary key adalah kolom yang uniquely mengidentifikasi setiap baris dalam tabel.

### Foreign Key

Foreign key adalah kolom yang membuat relationship antara dua tabel.

## SQL Commands

### DDL (Data Definition Language)

```sql
-- Membuat database
CREATE DATABASE universitas;

-- Membuat tabel
CREATE TABLE mahasiswa (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nim VARCHAR(10) UNIQUE NOT NULL,
    nama VARCHAR(100) NOT NULL,
    jurusan VARCHAR(50),
    tanggal_lahir DATE,
    ipk DECIMAL(3,2)
);

-- Menambah kolom
ALTER TABLE mahasiswa 
ADD COLUMN email VARCHAR(100);

-- Menghapus tabel
DROP TABLE IF EXISTS mahasiswa;
```

### DML (Data Manipulation Language)

```sql
-- INSERT: Menambah data
INSERT INTO mahasiswa (nim, nama, jurusan, tanggal_lahir, ipk)
VALUES ('2021001', 'Budi Santoso', 'Informatika', '2003-05-15', 3.75);

-- Menambah multiple rows
INSERT INTO mahasiswa (nim, nama, jurusan, ipk) VALUES
('2021002', 'Ani Wijaya', 'Sistem Informasi', 3.85),
('2021003', 'Citra Dewi', 'Informatika', 3.92),
('2021004', 'Doni Prasetyo', 'Teknik Komputer', 3.45);

-- SELECT: Mengambil data
SELECT * FROM mahasiswa;

SELECT nama, jurusan, ipk 
FROM mahasiswa 
WHERE ipk > 3.5;

-- UPDATE: Mengubah data
UPDATE mahasiswa 
SET ipk = 3.80 
WHERE nim = '2021001';

-- DELETE: Menghapus data
DELETE FROM mahasiswa 
WHERE nim = '2021004';
```

## Query Lanjutan

### WHERE Clause dengan Operator

```sql
-- Operator perbandingan
SELECT * FROM mahasiswa WHERE ipk >= 3.5;

-- LIKE untuk pattern matching
SELECT * FROM mahasiswa WHERE nama LIKE 'B%';

-- IN untuk multiple values
SELECT * FROM mahasiswa 
WHERE jurusan IN ('Informatika', 'Sistem Informasi');

-- BETWEEN untuk range
SELECT * FROM mahasiswa 
WHERE ipk BETWEEN 3.5 AND 4.0;
```

### JOIN

```sql
-- INNER JOIN
SELECT m.nama, m.nim, n.mata_kuliah, n.nilai
FROM mahasiswa m
INNER JOIN nilai n ON m.id = n.mahasiswa_id;

-- LEFT JOIN
SELECT m.nama, n.nilai
FROM mahasiswa m
LEFT JOIN nilai n ON m.id = n.mahasiswa_id;

-- RIGHT JOIN
SELECT m.nama, n.nilai
FROM mahasiswa m
RIGHT JOIN nilai n ON m.id = n.mahasiswa_id;
```

### Aggregate Functions

```sql
-- COUNT
SELECT COUNT(*) as total_mahasiswa FROM mahasiswa;

-- AVG
SELECT AVG(ipk) as rata_rata_ipk FROM mahasiswa;

-- MAX dan MIN
SELECT MAX(ipk) as ipk_tertinggi, MIN(ipk) as ipk_terendah 
FROM mahasiswa;

-- SUM
SELECT SUM(sks) as total_sks FROM mata_kuliah;

-- GROUP BY
SELECT jurusan, COUNT(*) as jumlah, AVG(ipk) as rata_ipk
FROM mahasiswa
GROUP BY jurusan;

-- HAVING (filter setelah GROUP BY)
SELECT jurusan, AVG(ipk) as rata_ipk
FROM mahasiswa
GROUP BY jurusan
HAVING AVG(ipk) > 3.5;
```

### Subquery

```sql
-- Subquery di WHERE
SELECT nama, ipk 
FROM mahasiswa
WHERE ipk > (SELECT AVG(ipk) FROM mahasiswa);

-- Subquery di FROM
SELECT jurusan, avg_ipk
FROM (
    SELECT jurusan, AVG(ipk) as avg_ipk
    FROM mahasiswa
    GROUP BY jurusan
) as jurusan_stats
WHERE avg_ipk > 3.5;
```

## Normalisasi Database

### First Normal Form (1NF)
- Setiap kolom harus atomic (tidak bisa dibagi lagi)
- Tidak ada repeating groups

### Second Normal Form (2NF)
- Memenuhi 1NF
- Tidak ada partial dependency

### Third Normal Form (3NF)
- Memenuhi 2NF
- Tidak ada transitive dependency

## Contoh Kasus: E-Commerce

```sql
-- Tabel Products
CREATE TABLE products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    category_id INT,
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- Tabel Orders
CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10,2),
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

-- Query kompleks: Laporan penjualan per kategori
SELECT 
    c.category_name,
    COUNT(DISTINCT o.order_id) as total_orders,
    SUM(oi.quantity) as total_items_sold,
    SUM(oi.quantity * oi.price) as total_revenue
FROM categories c
JOIN products p ON c.category_id = p.category_id
JOIN order_items oi ON p.product_id = oi.product_id
JOIN orders o ON oi.order_id = o.order_id
WHERE o.order_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY c.category_id, c.category_name
ORDER BY total_revenue DESC;
```

## Index untuk Performance

```sql
-- Membuat index
CREATE INDEX idx_mahasiswa_jurusan ON mahasiswa(jurusan);

-- Composite index
CREATE INDEX idx_nama_jurusan ON mahasiswa(nama, jurusan);

-- Unique index
CREATE UNIQUE INDEX idx_nim ON mahasiswa(nim);
```

## Transaction

```sql
-- Memulai transaction
START TRANSACTION;

UPDATE accounts SET balance = balance - 1000 WHERE account_id = 1;
UPDATE accounts SET balance = balance + 1000 WHERE account_id = 2;

-- Commit jika berhasil
COMMIT;

-- Atau rollback jika ada error
ROLLBACK;
```

## Best Practices

1. ✅ Gunakan Primary Key di setiap tabel
2. ✅ Buat index pada kolom yang sering di-query
3. ✅ Gunakan prepared statements untuk mencegah SQL injection
4. ✅ Normalisasi database untuk menghindari redundansi
5. ✅ Backup database secara berkala

## Latihan Soal

1. Buat query untuk menampilkan mahasiswa dengan IPK tertinggi di setiap jurusan
2. Implementasikan transaction untuk transfer saldo antar akun
3. Jelaskan perbedaan INNER JOIN dan LEFT JOIN dengan contoh

## Tools yang Berguna

- **phpMyAdmin** - Web interface untuk MySQL
- **DBeaver** - Universal database tool
- **TablePlus** - Modern database GUI
- **MySQL Workbench** - Official MySQL GUI

---

> **Pro Tip:** Selalu test query pada sample data sebelum running di production!
