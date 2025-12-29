---
title: "Algoritma Sorting dan Searching"
category: "Algoritma"
description: "Memahami berbagai algoritma sorting dan searching beserta kompleksitasnya"
order: 4
duration: "30 menit"
date: "2025-01-18"
---

# Algoritma Sorting dan Searching

## Pengenalan

Algoritma sorting dan searching adalah fundamental dalam ilmu komputer yang digunakan untuk mengurutkan dan mencari data.

## Algoritma Sorting

### 1. Bubble Sort

Algoritma paling sederhana yang membandingkan elemen bersebelahan dan menukarnya jika urutannya salah.

```javascript
function bubbleSort(arr) {
    const n = arr.length;
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    
    return arr;
}

// Contoh penggunaan
const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log(bubbleSort(numbers)); 
// Output: [11, 12, 22, 25, 34, 64, 90]
```

**Kompleksitas:**
- Time: O(n²)
- Space: O(1)

### 2. Selection Sort

Mencari elemen terkecil dan menempatkannya di posisi yang tepat.

```python
def selection_sort(arr):
    n = len(arr)
    
    for i in range(n):
        min_idx = i
        
        for j in range(i+1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    
    return arr

# Contoh
data = [64, 25, 12, 22, 11]
print(selection_sort(data))
# Output: [11, 12, 22, 25, 64]
```

**Kompleksitas:**
- Time: O(n²)
- Space: O(1)

### 3. Insertion Sort

Membangun sorted array satu item pada satu waktu.

```java
public class InsertionSort {
    public static void insertionSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            
            arr[j + 1] = key;
        }
    }
    
    public static void main(String[] args) {
        int[] data = {12, 11, 13, 5, 6};
        insertionSort(data);
        
        for (int num : data) {
            System.out.print(num + " ");
        }
        // Output: 5 6 11 12 13
    }
}
```

**Kompleksitas:**
- Time: O(n²) worst case, O(n) best case
- Space: O(1)

### 4. Merge Sort

Algoritma divide-and-conquer yang membagi array menjadi dua, sort, dan merge.

```python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    
    result.extend(left[i:])
    result.extend(right[j:])
    
    return result

# Contoh
data = [38, 27, 43, 3, 9, 82, 10]
print(merge_sort(data))
# Output: [3, 9, 10, 27, 38, 43, 82]
```

**Kompleksitas:**
- Time: O(n log n)
- Space: O(n)

### 5. Quick Sort

Memilih pivot dan mempartisi array.

```javascript
function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = partition(arr, low, high);
        
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

// Contoh
const arr = [10, 7, 8, 9, 1, 5];
console.log(quickSort(arr));
// Output: [1, 5, 7, 8, 9, 10]
```

**Kompleksitas:**
- Time: O(n log n) average, O(n²) worst case
- Space: O(log n)

## Perbandingan Algoritma Sorting

| Algoritma | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble    | O(n) | O(n²)   | O(n²) | O(1)  | Yes    |
| Selection | O(n²)| O(n²)   | O(n²) | O(1)  | No     |
| Insertion | O(n) | O(n²)   | O(n²) | O(1)  | Yes    |
| Merge     | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick     | O(n log n) | O(n log n) | O(n²) | O(log n) | No |

## Algoritma Searching

### 1. Linear Search

Mencari secara berurutan dari awal hingga akhir.

```python
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

# Contoh
data = [2, 4, 0, 1, 9, 7, 3]
result = linear_search(data, 9)
print(f"Element found at index: {result}")
# Output: Element found at index: 4
```

**Kompleksitas:**
- Time: O(n)
- Space: O(1)

### 2. Binary Search

Hanya bisa digunakan pada array yang sudah sorted.

```javascript
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            return mid;
        }
        
        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}

// Contoh
const sortedArr = [1, 3, 5, 7, 9, 11, 13, 15];
console.log(binarySearch(sortedArr, 7));  // Output: 3
console.log(binarySearch(sortedArr, 10)); // Output: -1
```

**Kompleksitas:**
- Time: O(log n)
- Space: O(1)

### 3. Binary Search (Recursive)

```python
def binary_search_recursive(arr, target, left, right):
    if left > right:
        return -1
    
    mid = (left + right) // 2
    
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search_recursive(arr, target, mid + 1, right)
    else:
        return binary_search_recursive(arr, target, left, mid - 1)

# Contoh
data = [1, 3, 5, 7, 9, 11, 13]
result = binary_search_recursive(data, 5, 0, len(data) - 1)
print(f"Found at index: {result}")
# Output: Found at index: 2
```

## Visualisasi Binary Search

```
Array: [1, 3, 5, 7, 9, 11, 13, 15]
Target: 7

Step 1: left=0, right=7, mid=3
        [1, 3, 5, |7|, 9, 11, 13, 15]
        arr[3] = 7 ✓ Found!
```

## Aplikasi Real World

### Sorting
1. **E-commerce**: Mengurutkan produk berdasarkan harga
2. **Social Media**: Mengurutkan post berdasarkan waktu
3. **Database**: Indexing dan query optimization

### Searching
1. **Search Engine**: Mencari website
2. **File System**: Mencari file
3. **Phone Book**: Mencari kontak

## Tips Memilih Algoritma

**Gunakan Quick Sort jika:**
- Butuh kecepatan rata-rata yang baik
- Space complexity penting

**Gunakan Merge Sort jika:**
- Butuh stable sort
- Data sangat besar (external sorting)

**Gunakan Insertion Sort jika:**
- Data hampir sorted
- Array kecil (< 50 elements)

## Latihan

1. Implementasikan Heap Sort
2. Modifikasi Binary Search untuk menemukan first occurrence
3. Buat benchmark perbandingan sorting algorithms

## Challenge

```javascript
// Tantangan: Sort array of objects by multiple fields
const students = [
    { name: "Alice", grade: 85, age: 20 },
    { name: "Bob", grade: 85, age: 22 },
    { name: "Charlie", grade: 90, age: 20 }
];

// Sort by grade (desc), then by age (asc)
// Expected: Charlie, Alice, Bob
```

---

> **Remember:** Algoritma terbaik tergantung pada konteks penggunaannya!
