---
title: "Pemrograman Berorientasi Objek"
category: "Pemrograman"
description: "Memahami konsep OOP: Class, Object, Inheritance, Polymorphism, dan Encapsulation"
order: 5
duration: "25 menit"
date: "2025-01-19"
---

# Pemrograman Berorientasi Objek (OOP)

## Apa itu OOP?

Object-Oriented Programming (OOP) adalah paradigma pemrograman yang menggunakan "objek" - struktur data yang berisi data (attributes) dan kode (methods).

## 4 Pilar OOP

### 1. Encapsulation (Enkapsulasi)

Menyembunyikan detail implementasi dan hanya menampilkan fungsi yang diperlukan.

```python
class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance  # Private attribute
    
    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount
            return True
        return False
    
    def withdraw(self, amount):
        if 0 < amount <= self.__balance:
            self.__balance -= amount
            return True
        return False
    
    def get_balance(self):
        return self.__balance

# Penggunaan
account = BankAccount("John", 1000)
account.deposit(500)
print(account.get_balance())  # Output: 1500
```

### 2. Inheritance (Pewarisan)

Class dapat mewarisi properties dan methods dari class lain.

```java
// Parent class
class Animal {
    String name;
    
    public Animal(String name) {
        this.name = name;
    }
    
    public void makeSound() {
        System.out.println("Some sound...");
    }
}

// Child class
class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }
    
    @Override
    public void makeSound() {
        System.out.println("Woof! Woof!");
    }
    
    public void fetch() {
        System.out.println(name + " is fetching the ball!");
    }
}

// Penggunaan
Dog myDog = new Dog("Buddy");
myDog.makeSound();  // Output: Woof! Woof!
myDog.fetch();      // Output: Buddy is fetching the ball!
```

### 3. Polymorphism (Polimorfisme)

Kemampuan object untuk mengambil banyak bentuk.

```javascript
class Shape {
    calculateArea() {
        return 0;
    }
}

class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
    
    calculateArea() {
        return Math.PI * this.radius ** 2;
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    
    calculateArea() {
        return this.width * this.height;
    }
}

// Polymorphism in action
const shapes = [
    new Circle(5),
    new Rectangle(4, 6),
    new Circle(3)
];

shapes.forEach(shape => {
    console.log(`Area: ${shape.calculateArea()}`);
});
```

### 4. Abstraction (Abstraksi)

Menyembunyikan kompleksitas dan hanya menampilkan fitur esensial.

```python
from abc import ABC, abstractmethod

class Vehicle(ABC):
    def __init__(self, brand):
        self.brand = brand
    
    @abstractmethod
    def start_engine(self):
        pass
    
    @abstractmethod
    def stop_engine(self):
        pass

class Car(Vehicle):
    def start_engine(self):
        return f"{self.brand} car engine started!"
    
    def stop_engine(self):
        return f"{self.brand} car engine stopped!"

class Motorcycle(Vehicle):
    def start_engine(self):
        return f"{self.brand} motorcycle engine started!"
    
    def stop_engine(self):
        return f"{self.brand} motorcycle engine stopped!"

# Penggunaan
my_car = Car("Toyota")
print(my_car.start_engine())
```

## Class dan Object

### Membuat Class

```javascript
class Student {
    constructor(name, nim, major) {
        this.name = name;
        this.nim = nim;
        this.major = major;
        this.grades = [];
    }
    
    addGrade(grade) {
        this.grades.push(grade);
    }
    
    getAverage() {
        if (this.grades.length === 0) return 0;
        const sum = this.grades.reduce((a, b) => a + b, 0);
        return sum / this.grades.length;
    }
    
    getInfo() {
        return `${this.name} (${this.nim}) - ${this.major}`;
    }
}

// Membuat object
const student1 = new Student("Alice", "2021001", "Informatika");
student1.addGrade(85);
student1.addGrade(90);
student1.addGrade(88);

console.log(student1.getInfo());
console.log(`Average: ${student1.getAverage()}`);
```

## Constructor dan Destructor

```python
class Database:
    def __init__(self, host, port):
        self.host = host
        self.port = port
        self.connection = None
        print(f"Connecting to {host}:{port}...")
    
    def connect(self):
        self.connection = f"Connected to {self.host}"
        return self.connection
    
    def __del__(self):
        print("Closing database connection...")

# Penggunaan
db = Database("localhost", 5432)
db.connect()
```

## Static Methods dan Class Methods

```python
class MathUtils:
    PI = 3.14159
    
    @staticmethod
    def add(a, b):
        return a + b
    
    @staticmethod
    def multiply(a, b):
        return a * b
    
    @classmethod
    def circle_area(cls, radius):
        return cls.PI * radius ** 2

# Penggunaan tanpa membuat instance
result = MathUtils.add(5, 3)
area = MathUtils.circle_area(10)
```

## Multiple Inheritance

```python
class Flyer:
    def fly(self):
        return "Flying in the sky!"

class Swimmer:
    def swim(self):
        return "Swimming in water!"

class Duck(Flyer, Swimmer):
    def quack(self):
        return "Quack quack!"

# Penggunaan
duck = Duck()
print(duck.fly())   # Output: Flying in the sky!
print(duck.swim())  # Output: Swimming in water!
print(duck.quack()) # Output: Quack quack!
```

## Design Patterns

### Singleton Pattern

```javascript
class Database {
    static instance = null;
    
    constructor() {
        if (Database.instance) {
            return Database.instance;
        }
        
        this.connection = "Connected";
        Database.instance = this;
    }
    
    query(sql) {
        return `Executing: ${sql}`;
    }
}

// Selalu return instance yang sama
const db1 = new Database();
const db2 = new Database();
console.log(db1 === db2); // true
```

### Factory Pattern

```python
class AnimalFactory:
    @staticmethod
    def create_animal(animal_type):
        if animal_type == "dog":
            return Dog()
        elif animal_type == "cat":
            return Cat()
        elif animal_type == "bird":
            return Bird()
        else:
            raise ValueError(f"Unknown animal type: {animal_type}")

class Dog:
    def speak(self):
        return "Woof!"

class Cat:
    def speak(self):
        return "Meow!"

class Bird:
    def speak(self):
        return "Tweet!"

# Penggunaan
factory = AnimalFactory()
dog = factory.create_animal("dog")
print(dog.speak())  # Output: Woof!
```

## Real-World Example: E-Commerce System

```javascript
class Product {
    constructor(id, name, price, stock) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }
    
    reduceStock(quantity) {
        if (this.stock >= quantity) {
            this.stock -= quantity;
            return true;
        }
        return false;
    }
}

class CartItem {
    constructor(product, quantity) {
        this.product = product;
        this.quantity = quantity;
    }
    
    getSubtotal() {
        return this.product.price * this.quantity;
    }
}

class ShoppingCart {
    constructor() {
        this.items = [];
    }
    
    addItem(product, quantity) {
        const item = new CartItem(product, quantity);
        this.items.push(item);
    }
    
    getTotal() {
        return this.items.reduce((total, item) => {
            return total + item.getSubtotal();
        }, 0);
    }
    
    checkout() {
        let success = true;
        
        this.items.forEach(item => {
            if (!item.product.reduceStock(item.quantity)) {
                success = false;
            }
        });
        
        if (success) {
            this.items = [];
            return "Checkout successful!";
        }
        return "Checkout failed: Insufficient stock";
    }
}

// Penggunaan
const laptop = new Product(1, "Laptop", 10000000, 5);
const mouse = new Product(2, "Mouse", 150000, 20);

const cart = new ShoppingCart();
cart.addItem(laptop, 1);
cart.addItem(mouse, 2);

console.log(`Total: Rp ${cart.getTotal()}`);
console.log(cart.checkout());
```

## Best Practices

1. ✅ **Single Responsibility**: Setiap class harus punya satu tanggung jawab
2. ✅ **DRY (Don't Repeat Yourself)**: Hindari duplikasi kode
3. ✅ **Composition over Inheritance**: Prefer komposisi daripada inheritance
4. ✅ **SOLID Principles**: Ikuti prinsip SOLID
5. ✅ **Meaningful Names**: Gunakan nama yang deskriptif

## SOLID Principles

- **S**ingle Responsibility Principle
- **O**pen/Closed Principle
- **L**iskov Substitution Principle
- **I**nterface Segregation Principle
- **D**ependency Inversion Principle

## Latihan

1. Buat class `Library` dengan methods untuk add, remove, dan search books
2. Implementasikan inheritance: `Employee` → `Manager`, `Developer`, `Designer`
3. Buat shopping cart system dengan discount system menggunakan polymorphism

## Quiz

1. Apa perbedaan antara class dan object?
2. Jelaskan keuntungan encapsulation!
3. Kapan sebaiknya menggunakan abstract class vs interface?

---

> **Tips:** Mulai dengan design yang sederhana, refactor ketika dibutuhkan!
