# 📚 Perpus API — Dokumentasi API


### Instalasi

```bash
# Clone repository
git clone <repo-url>

# Install dependencies
npm install

# Konfigurasi .env
# Sesuaikan variabel database dan JWT_SECRET

# Jalankan server (development)
npm run dev

Server berjalan pada `http://localhost:3000`

**Base URL:** `http://localhost:3000/api`

---

## 🔐 Autentikasi

API ini menggunakan **JWT (JSON Web Token)** dengan skema **Bearer Token**.

Semua endpoint (kecuali `/api/auth/login`) membutuhkan header:

```
Authorization: Bearer <token>
```

Endpoint admin membutuhkan user dengan role `admin`.

---

## 📦 Format Response

Semua response JSON menggunakan format standar berikut:

**Success Response:**
```json
{
  "status": true,
  "message": "Deskripsi keberhasilan",
  "data": { }
}
```

**Error Response:**
```json
{
  "status": false,
  "message": "Deskripsi error"
}
```

**Validation Error:**
```json
{
  "status": false,
  "errors": ["pesan error 1", "pesan error 2"]
}
```

---

## 📡 Endpoint API

### 1. Auth

#### `POST` /api/auth/login

Login dan mendapatkan JWT token.

> 🔓 **Tidak membutuhkan autentikasi**

**Request Body:**

| Field      | Tipe     | Wajib | Keterangan  |
|------------|----------|-------|-------------|
| `username` | `string` | ✅    | Username    |
| `password` | `string` | ✅    | Password    |

**Contoh Request:**
```json
{
  "username": "admin",
  "password": "password123"
}
```

**Success Response:** `200 OK`
```json
{
  "status": true,
  "message": "Login berhasil",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Error Response:** `401 Unauthorized`
```json
{
  "status": false,
  "message": "Username atau password salah"
}
```

---

### 2. Books

> 🔒 **Semua endpoint buku membutuhkan autentikasi (Bearer Token) admin selain GET /api/books dan GET /api/books/:id**

---

#### `GET` /api/books

Mengambil daftar semua buku dengan paginasi.

**Query Parameters:**

| Parameter | Tipe      | Default | Keterangan           |
|-----------|-----------|---------|----------------------|
| `page`    | `integer` | `1`     | Halaman ke-          |
| `limit`   | `integer` | `20`    | Jumlah data per halaman |

**Success Response:** `200 OK`
```json
{
  "status": true,
  "message": "Daftar buku berhasil diambil",
  "data": [
    {
      "id": 1,
      "judul": "Belajar Node.js",
      "pengarang": "John Doe",
      "stok": 5,
      "image_url": "https://example.com/image.jpg",
      "nama_kategori": "Pemrograman"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "totalData": 50,
    "totalPages": 3
  }
}
```

---

#### `GET` /api/books/:id

Mengambil detail buku berdasarkan ID.

**Path Parameters:**

| Parameter | Tipe      | Keterangan |
|-----------|-----------|------------|
| `id`      | `integer` | ID buku    |

**Success Response:** `200 OK`
```json
{
  "status": true,
  "data": {
    "id": 1,
    "judul": "Belajar Node.js",
    "pengarang": "John Doe",
    "stok": 5,
    "nama_kategori": "Teknik Informatika"
  }
}
```

---

#### `POST` /api/books

Menambahkan buku baru.

**Request Body:**

| Field       | Tipe     | Wajib | Keterangan                |
|-------------|----------|-------|---------------------------|
| `kode_buku` | `string` | ✅    | Kode buku (maks 20 char)  |
| `judul`     | `string` | ✅    | Judul buku (maks 200 char)|
| `image_url` | `string` | ❌    | URL gambar buku            |
| `stok`      | `integer`| ✅    | Stok buku (min 0)          |

**Contoh Request:**
```json
{
  "judul": "Belajar Node.js",
  "image_url": "https://example.com/image.jpg",
  "stok": 10
}
```

**Success Response:** `201 Created`
```json
{
  "status": true,
  "message": "Buku berhasil ditambahkan",
  "id": 1
}
```

---

#### `PATCH` /api/books/:id

Mengupdate data buku.

**Path Parameters:**

| Parameter | Tipe      | Keterangan |
|-----------|-----------|------------|
| `id`      | `integer` | ID buku    |

**Request Body:** (field yang ingin diupdate)

| Field       | Tipe     | Wajib | Keterangan                |
|-------------|----------|-------|---------------------------|
| `kode_buku` | `string` | ❌    | Kode buku (maks 20 char)  |
| `judul`     | `string` | ❌    | Judul buku (maks 200 char)|
| `image_url` | `string` | ❌    | URL gambar buku            |
| `stok`      | `integer`| ❌    | Stok buku (min 0)          |

**Success Response:** `200 OK`
```json
{
  "status": true,
  "message": "Buku berhasil diupdate"
}
```

---

#### `DELETE` /api/books/:id

Menghapus buku berdasarkan ID.

**Path Parameters:**

| Parameter | Tipe      | Keterangan |
|-----------|-----------|------------|
| `id`      | `integer` | ID buku    |

**Success Response:** `200 OK`
```json
{
  "status": true,
  "message": "Buku berhasil dihapus"
}
```

---

#### `GET` /api/books/search

Mencari buku berdasarkan judul.

**Query Parameters:**

| Parameter | Tipe     | Wajib | Keterangan          |
|-----------|----------|-------|---------------------|
| `q`       | `string` | ✅    | Kata kunci pencarian |

**Contoh:** `/api/books/search?q=node`

**Success Response:** `200 OK`
```json
{
  "status": true,
  "data": [
    {
      "id": 1,
      "judul": "Belajar Node.js",
      "pengarang": "John Doe",
      "stok": 5
    }
  ]
}
```

---

### 3. Anggota

> 🔒 **Semua endpoint anggota membutuhkan autentikasi (Bearer Token) admin**

---

#### `GET` /api/anggota

Mengambil daftar semua anggota.

**Success Response:** `200 OK`
```json
{
  "status": true,
  "data": [
    {
      "id": 1,
      "nim": "123456",
      "nama_lengkap": "John Doe",
      "jurusan": "Teknik Informatika",
      "no_telp": "08123456789"
    }
  ]
}
```

---

#### `GET` /api/anggota/:id

Mengambil detail anggota berdasarkan ID.

**Path Parameters:**

| Parameter | Tipe      | Keterangan  |
|-----------|-----------|-------------|
| `id`      | `integer` | ID anggota  |

**Success Response:** `200 OK`
```json
{
  "status": true,
  "data": {
    "id": 2,
    "user_id": 6,
    "nama_lengkap": "John Doe",
    "nim": "123456",
    "jurusan": "Teknik Informatika",
    "no_telp": "08123456789"
  }
}
```

---

#### `POST` /api/anggota

Membuat akun mahasiswa dan profil anggota baru.

**Request Body:**

| Field          | Tipe     | Wajib | Keterangan                  |
|----------------|----------|-------|-----------------------------|
| `nim`          | `string` | ✅    | NIM mahasiswa (maks 20 char)|
| `password`     | `string` | ✅    | Password akun               |
| `nama_lengkap` | `string` | ✅    | Nama lengkap (maks 150 char)|
| `jurusan`      | `string` | ❌    | Jurusan (maks 100 char)     |
| `no_telp`      | `string` | ❌    | No. telepon (maks 20 char)  |

**Contoh Request:**
```json
{
  "nim": "123456",
  "password": "password123",
  "nama_lengkap": "John Doe",
  "jurusan": "Teknik Informatika",
  "no_telp": "08123456789"
}
```

**Success Response:** `201 Created`
```json
{
  "status": true,
  "message": "Akun mahasiswa dan profil anggota berhasil dibuat",
  "data": {
    "user_id": 6,
    "nim": "123456",
    "nama_lengkap": "John Doe"
  }
}
```

---

#### `PUT` /api/anggota/:id

Mengupdate data anggota.

**Path Parameters:**

| Parameter | Tipe      | Keterangan  |
|-----------|-----------|-------------|
| `id`      | `integer` | ID anggota  |

**Request Body:**

| Field          | Tipe     | Wajib | Keterangan                  |
|----------------|----------|-------|-----------------------------|
| `nim`          | `string` | ✅    | NIM mahasiswa (maks 20 char)|
| `nama_lengkap` | `string` | ✅    | Nama lengkap (maks 150 char)|
| `jurusan`      | `string` | ❌    | Jurusan (maks 100 char)     |
| `no_telp`      | `string` | ❌    | No. telepon (maks 20 char)  |

**Success Response:** `200 OK`
```json
{
  "status": true,
  "message": "Data anggota berhasil diupdate"
}
```

---

#### `DELETE` /api/anggota/:id

Menghapus anggota dan akun terkait.

**Path Parameters:**

| Parameter | Tipe      | Keterangan  |
|-----------|-----------|-------------|
| `id`      | `integer` | ID anggota  |

**Success Response:** `200 OK`
```json
{
  "status": true,
  "message": "Anggota dan akun berhasil dihapus"
}
```

---

#### `GET` /api/anggota/search

Mencari anggota berdasarkan nama lengkap atau NIM.

**Query Parameters:**

| Parameter | Tipe     | Wajib | Keterangan          |
|-----------|----------|-------|---------------------|
| `q`       | `string` | ✅    | Kata kunci pencarian |

**Contoh:** `/api/anggota/search?q=john`

**Success Response:** `200 OK`
```json
{
  "status": true,
  "data": [
    {
      "id": 1,
      "nim": "123456",
      "nama_lengkap": "John Doe",
      "jurusan": "Teknik Informatika"
    }
  ]
}
```

---

### 4. Transactions (User)

> 🔒 **Membutuhkan autentikasi (Bearer Token)**
>
> User ID diambil otomatis dari token JWT.

---

#### `POST` /api/transactions/pinjam

Meminjam buku (sebagai user yang sedang login).

**Request Body:**

| Field        | Tipe      | Wajib | Keterangan                        |
|--------------|-----------|-------|-----------------------------------|
| `book_id`    | `integer` | ✅    | ID buku yang dipinjam             |
| `lama_pinjam`| `integer` | ❌    | Durasi pinjam dalam hari (1–14)   |

**Contoh Request:**
```json
{
  "book_id": 1,
  "lama_pinjam": 7
}
```

**Success Response:** `201 Created`
```json
{
  "status": true,
  "message": "Buku berhasil dipinjam",
  "data": {
    "transaction_id": 7,
    "status": "BOOKING",
    "pesan": "Buku berhasil di-booking. Harap ambil ke perpustakaan sebelum besok."
  }
}
```

### 5. Transactions (Admin)

> 🔒 **Membutuhkan autentikasi (Bearer Token) + Role `admin`**

---

#### `POST` /api/admin/transactions/pinjam

Admin mencatat peminjaman buku untuk mahasiswa.

**Request Body:**

| Field        | Tipe     | Wajib | Keterangan                          |
|--------------|----------|-------|-------------------------------------|
| `nim`        | `string` | ✅    | NIM mahasiswa (maks 20 char)        |
| `book_id`    | `integer`| ✅    | ID buku yang dipinjam               |
| `tgl_kembali`| `string` | ✅    | Tanggal kembali (format: YYYY-MM-DD)|

**Contoh Request:**
```json
{
  "nim": "123456",
  "book_id": 1,
  "tgl_kembali": "2026-03-20"
}
```

**Success Response:** `201 Created`
```json
{
  "status": true,
  "message": "Transaksi peminjaman oleh Admin berhasil dicatat",
  "data": {
    "transaction_id": 10,
    "book_id": 6,
    "dipinjam_oleh_nim": "12345678",
    "tgl_pinjam": "2026-03-09T03:37:26.995Z",
    "tgl_kembali": "2026-04-01T00:00:00.000Z",
    "status": "DIPINJAM",
    "pesan": "Buku berhasil dipinjamkan kepada Budi (NIM: 12345678)."
  }
}
```

---

#### `POST` /api/admin/transactions/kembali

Admin memproses pengembalian buku.

**Request Body:**

| Field                  | Tipe      | Wajib | Keterangan                       |
|------------------------|-----------|-------|----------------------------------|
| `transaction_id`       | `integer` | ✅    | ID transaksi peminjaman          |

**Success Response:** `200 OK`
```json
{
  "status": true,
  "message": "Buku berhasil diproses kembali oleh Admin",
  "data": {
    "transaction_id": 9,
    "status": "DIKEMBALIKAN",
    "catatan_admin": "Pengembalian berhasil (Tepat waktu)."
  }
}
```

---

#### `PUT` /api/admin/transactions/approve

Admin menyetujui booking dan memproses menjadi peminjaman aktif.

**Request Body:**

| Field                  | Tipe      | Wajib | Keterangan                       |
|------------------------|-----------|-------|----------------------------------|
| `transaction_id`       | `integer` | ✅    | ID transaksi booking             |
| `tgl_kembali`          | `string`  | ✅    | Tanggal kembali      |

**Success Response:** `200 OK`
```json
{
  "status": true,
  "message": "Transaksi booking berhasil disetujui dan diproses menjadi peminjaman",
  "data": {
    "transaction_id": 8,
    "status": "DIPINJAM",
    "tgl_pinjam": "2026-03-09T03:09:56.022Z",
    "tgl_kembali": "2026-05-05T00:00:00.000Z"
  }
}
```

---

#### `GET` /api/admin/transactions

Mengambil daftar semua transaksi.

**Success Response:** `200 OK`
```json
{
  "status": true,
  "message": "Daftar semua transaksi berhasil diambil",
  "data": [ ]
}
```

---

## ⚠️ Error Handling

| Status Code | Keterangan                                |
|-------------|-------------------------------------------|
| `400`       | Bad Request — Validasi gagal              |
| `401`       | Unauthorized — Token tidak ada / invalid  |
| `403`       | Forbidden — Akses ditolak (bukan admin)   |
| `404`       | Not Found — Data tidak ditemukan          |
| `500`       | Internal Server Error                     |

**Contoh Error Response:**

```json
{
  "status": false,
  "errors": "Data tidak ditemukan"
}
```

