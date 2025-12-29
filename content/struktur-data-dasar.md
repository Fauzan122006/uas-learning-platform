---
title: "Pengenalan Struktur Data"
category: "Struktur Data"
description: "Memahami konsep dasar struktur data dan pentingnya dalam pemrograman"
order: 1
duration: "15 menit"
date: "2025-01-15"
---

# Pengenalan Struktur Data

## Apa itu Struktur Data?

Struktur data adalah cara mengorganisir dan menyimpan data dalam komputer sehingga dapat digunakan secara efisien. Struktur data yang tepat dapat meningkatkan performa program secara signifikan.

## Mengapa Struktur Data Penting?

> Struktur data yang baik adalah fondasi dari algoritma yang efisien.

Beberapa alasan pentingnya struktur data:

1. **Efisiensi Waktu**: Memilih struktur data yang tepat dapat mengurangi waktu eksekusi program
2. **Efisiensi Memori**: Mengoptimalkan penggunaan memori
3. **Kemudahan Pemeliharaan**: Kode menjadi lebih mudah dipahami dan di-maintain
4. **Skalabilitas**: Program dapat menangani data yang lebih besar

## Jenis-jenis Struktur Data

### 1. Array (Larik)

Array adalah struktur data yang menyimpan elemen-elemen dengan tipe data yang sama dalam urutan yang berurutan.

```javascript
// Contoh Array di JavaScript
const numbers = [1, 2, 3, 4, 5];
const fruits = ["apel", "mangga", "jeruk"];

console.log(numbers[0]); // Output: 1
console.log(fruits[1]);  // Output: mangga
```

**Karakteristik Array:**
- Akses elemen sangat cepat (O(1))
- Ukuran fixed (pada beberapa bahasa pemrograman)
- Index dimulai dari 0

### 2. Linked List

Linked List adalah struktur data linear di mana setiap elemen (node) menunjuk ke elemen berikutnya.

```python
# Contoh sederhana Node untuk Linked List
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None
    
    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        
        current = self.head
        while current.next:
            current = current.next
        current.next = new_node
```

### 3. Stack (Tumpukan)

Stack menggunakan prinsip **LIFO** (Last In First Out) - elemen terakhir yang masuk adalah yang pertama keluar.

```java
// Contoh Stack di Java
Stack<Integer> stack = new Stack<>();

stack.push(10);  // Menambah elemen
stack.push(20);
stack.push(30);

System.out.println(stack.pop());  // Output: 30
System.out.println(stack.peek()); // Output: 20 (tanpa menghapus)
```

**Aplikasi Stack:**
- Undo/Redo pada text editor
- Browser back button
- Function call stack

### 4. Queue (Antrian)

Queue menggunakan prinsip **FIFO** (First In First Out) - elemen pertama yang masuk adalah yang pertama keluar.

```javascript
// Implementasi Queue sederhana
class Queue {
  constructor() {
    this.items = [];
  }
  
  enqueue(element) {
    this.items.push(element);
  }
  
  dequeue() {
    return this.items.shift();
  }
  
  front() {
    return this.items[0];
  }
}
```

## Tabel Perbandingan Kompleksitas

| Struktur Data | Akses | Pencarian | Insert | Delete |
|--------------|-------|-----------|---------|--------|
| Array        | O(1)  | O(n)      | O(n)    | O(n)   |
| Linked List  | O(n)  | O(n)      | O(1)    | O(1)   |
| Stack        | O(n)  | O(n)      | O(1)    | O(1)   |
| Queue        | O(n)  | O(n)      | O(1)    | O(1)   |

## Latihan Soal

1. Jelaskan perbedaan utama antara Array dan Linked List!
2. Berikan contoh kasus penggunaan Stack dalam kehidupan sehari-hari
3. Implementasikan Queue menggunakan bahasa pemrograman pilihanmu

## Referensi

- [Introduction to Algorithms - MIT](https://mitpress.mit.edu/)
- [Data Structures - GeeksforGeeks](https://www.geeksforgeeks.org/data-structures/)

---

**Tips Belajar:** Praktek adalah kunci! Cobalah implementasikan setiap struktur data yang dipelajari.
