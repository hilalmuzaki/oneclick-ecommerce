# One Click Ecommerce
Template for an e-commerce website with a simple setup for a non-tech client.

## Features
-   Responsive Design
-   Product Listing
-   Shopping Cart
-   Checkout
-   Order Management
-   User Authentication
-   Admin Panel
-   Product Management
-   Category Management
-   Order Management
-   User Management

## Tech Stack & Icon in this Repository
- React jsx
- Tailwind CSS
- Heroicon
- Hugeicon

## Setup Guide

### 1. Install via Composer (Recommended)

Jika sudah terdaftar di Packagist:
```bash
composer create-project hilalmuzaki/oneclick-ecommerce nama-project
cd nama-project
npm install
npm run build
```

Atau install langsung dari repository GitHub (tanpa Packagist):
```bash
composer create-project --repository='{"type":"vcs","url":"https://github.com/hilalmuzaki/oneclick-ecommerce"}' hilalmuzaki/oneclick-ecommerce nama-project
cd nama-project
npm install
npm run build
```

*(Opsional)* Jalankan seeder jika ingin mengisi data dummy awal:
```bash
php artisan db:seed
```

Jalankan server development (Laravel + Vite + Queue + Pail):
```bash
composer dev
```

### 2. Portable Setup (Non-Tech / Windows)
1. Download this repository with ZIP.
2. Extract the ZIP file.
3. Double click `MULAI.bat` to open the website.

## Developer
- [Hilal Muzaki](https://hilalmuzakim.my.id)