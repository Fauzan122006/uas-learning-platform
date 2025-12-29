---
title: "Konsep Jaringan Komputer"
category: "Jaringan"
description: "Memahami dasar-dasar jaringan komputer, topologi, dan protokol"
order: 2
duration: "20 menit"
date: "2025-01-16"
---

# Konsep Jaringan Komputer

## Pengertian Jaringan Komputer

Jaringan komputer adalah sekumpulan komputer dan perangkat lain yang saling terhubung untuk berbagi sumber daya dan informasi.

## Model OSI Layer

Model OSI (Open Systems Interconnection) terdiri dari 7 layer:

1. **Physical Layer** - Transmisi bit melalui media fisik
2. **Data Link Layer** - Transfer data antar node yang berdekatan
3. **Network Layer** - Routing dan forwarding paket
4. **Transport Layer** - Transfer data end-to-end
5. **Session Layer** - Mengelola session komunikasi
6. **Presentation Layer** - Format dan enkripsi data
7. **Application Layer** - Interface ke aplikasi

## Protokol TCP/IP

### TCP (Transmission Control Protocol)

TCP adalah protokol connection-oriented yang menjamin pengiriman data.

```python
# Contoh Socket TCP Server sederhana
import socket

server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server.bind(('localhost', 8080))
server.listen(5)

print("Server listening on port 8080...")

while True:
    client, address = server.accept()
    print(f"Connection from {address}")
    client.send(b"Welcome to server!")
    client.close()
```

### UDP (User Datagram Protocol)

UDP adalah protokol connectionless yang lebih cepat tapi tidak menjamin pengiriman.

## IP Addressing

### IPv4

Format: `192.168.1.1`

**Kelas IP Address:**

| Kelas | Range             | Default Subnet Mask |
|-------|-------------------|---------------------|
| A     | 1.0.0.0 - 126.0.0.0 | 255.0.0.0         |
| B     | 128.0.0.0 - 191.255.0.0 | 255.255.0.0   |
| C     | 192.0.0.0 - 223.255.255.0 | 255.255.255.0 |

### Subnetting

Subnetting membagi network menjadi subnet yang lebih kecil untuk efisiensi.

```bash
# Contoh perhitungan subnet
Network: 192.168.1.0/24
Subnet Mask: 255.255.255.0
Host yang tersedia: 254 (2^8 - 2)
```

## Topologi Jaringan

### 1. Topologi Bus

```
[PC1]---[PC2]---[PC3]---[PC4]
```

### 2. Topologi Star

```
       [Switch]
      /  |  |  \
   [PC1][PC2][PC3][PC4]
```

### 3. Topologi Ring

```
[PC1]---[PC2]
  |       |
[PC4]---[PC3]
```

## HTTP dan HTTPS

### HTTP Request Methods

```javascript
// Contoh HTTP Request dengan Fetch API
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

**Method HTTP:**
- `GET` - Mengambil data
- `POST` - Mengirim data baru
- `PUT` - Update data lengkap
- `PATCH` - Update sebagian data
- `DELETE` - Menghapus data

## DNS (Domain Name System)

DNS menerjemahkan nama domain menjadi IP address.

```bash
# Cek DNS dengan nslookup
nslookup google.com

# Atau dengan dig
dig google.com
```

## Keamanan Jaringan

> Keamanan jaringan adalah prioritas utama dalam era digital

### Konsep Dasar Keamanan:

1. **Firewall** - Memfilter traffic
2. **Encryption** - Mengamankan data
3. **VPN** - Koneksi aman melalui internet
4. **SSL/TLS** - Enkripsi untuk web

## Latihan

1. Jelaskan perbedaan TCP dan UDP!
2. Hitung jumlah host yang tersedia untuk network 192.168.10.0/26
3. Sebutkan 3 keuntungan topologi star dibanding bus

## Resources

- [Computer Networking: A Top-Down Approach](https://www.pearson.com/)
- [Cisco Networking Academy](https://www.netacad.com/)
