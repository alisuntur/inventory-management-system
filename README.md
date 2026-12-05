# Halı Sarayı — Inventory & Retail Management System

**Enterprise software prototype | NestJS · React · TypeScript · PostgreSQL**

[English overview](#english-overview) · [Türkçe](#türkçe-dokümantasyon)

## English overview

A retail management prototype for carpet dealers, bringing inventory, sales, procurement, customers, suppliers, finance and reporting into one application. It demonstrates how operational workflows can be represented in a relational database and exposed through a modular REST API.

| Module | Business purpose |
|---|---|
| Inventory | Track product stock and availability |
| Sales | Record orders, items and order status |
| Procurement | Track supplier orders and delivery status |
| Customers and suppliers | Manage business relationships and balances |
| Finance | Track collections, payments and receivables |
| Dashboard | Visualize business indicators and sales trends |

### Architecture and data integrity

```mermaid
flowchart LR
    A[React client] --> B[NestJS REST API]
    B --> C[Business modules and services]
    C --> D[TypeORM]
    D --> E[(PostgreSQL)]
    C --> F[Dashboard and finance queries]
```

The sales service uses a database transaction to check stock, update product quantities, persist the sale and update the customer balance. On an exception it rolls back the transaction. Sale items also preserve product names and prices at the time of sale. Concurrent updates and monetary precision still require further validation.

### Quick start

Use Node.js 22.12+ or a compatible newer LTS release. The backend is configured for a local PostgreSQL instance at port 5433, database `stitch_db`. Configure an isolated development database to match the settings in `backend/src/app.module.ts`.

```bash
git clone https://github.com/alisuntur/inventory-management-system.git
cd inventory-management-system
cd backend
npm ci
npm run start:dev
```

In a separate terminal, from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173. The API uses http://localhost:3000. The existing Windows launcher references Docker Compose, but the Compose configuration was not found at the documented repository-root path during this revision. The launcher requires that configuration to be restored before use.

### Verification and limitations

**Local demo only:** authentication and authorization are not implemented according to the current project documentation. Do not expose this prototype publicly or store real customer or financial data in it. Database settings are hardcoded and TypeORM schema synchronization is enabled for development. Docker setup, application builds and test results were not independently verified in this documentation revision.

Planned improvements: JWT and role-based access, environment-based configuration, controlled migrations, concurrent stock-update safety, decimal-safe financial calculations, validated order transitions, and automated tests/CI.

## Türkçe dokümantasyon

> **Halı Sarayı**, halı bayileri için geliştirilmiş tam entegre bir yönetim sistemidir.  
> Satış takibi, stok yönetimi, müşteri ve tedarikçi ilişkileri ile finans modüllerini tek bir platformda birleştirir.

---

## 📸 Ekran Görüntüleri

### Giriş Ekranı
![Login](./photos/Project%20(8).png)

### Genel Bakış (Dashboard)
![Dashboard](./photos/Project%20(7).png)

### Satışlar
![Satışlar](./photos/Project%20(6).png)

### Satın Alma (Fabrika Siparişleri)
![Satın Alma](./photos/Project%20(5).png)

### Tedarikçiler
![Tedarikçiler](./photos/Project%20(4).png)

### Stok Takibi
![Stok](./photos/Project%20(3).png)

### Müşteri Listesi
![Müşteriler](./photos/Project%20(2).png)

### Finans
![Finans](./photos/Project%20(1).png)

---

## 🎯 Projenin Amacı

**Halı Sarayı**, halı sektöründeki bayilerin günlük operasyonlarını dijital ortamda yönetmelerine olanak tanır. Temel hedefler:

| Hedef | Açıklama |
|---|---|
| 📦 **Stok Kontrolü** | Ürün girişi ve çıkışlarını gerçek zamanlı takip edin, kritik stok seviyelerinde uyarı alın |
| 💰 **Satış Yönetimi** | Müşterilere yapılan satışları kaydedin, sipariş durumlarını takip edin |
| 🏭 **Tedarik Zinciri** | Fabrikalardan ürün siparişlerini yönetin, teslim süreçlerini izleyin |
| 👥 **Müşteri Portföyü** | Bireysel ve kurumsal müşteri bakiyelerini, sipariş geçmişlerini görüntüleyin |
| 💳 **Finans Takibi** | Tahsilatları ve tedarikçi ödemelerini kayıt altına alın, alacak/borç dengesini görün |
| 📊 **Analitik Panel** | Satış trendleri, marka dağılımı ve en borçlu müşteriler gibi görsel raporlar |

---

## 🛠️ Teknoloji Yığını

### Frontend
| Teknoloji | Versiyon | Açıklama |
|---|---|---|
| React | 19 | UI kütüphanesi |
| Vite | 7 | Build ve geliştirme sunucusu |
| TypeScript | 5+ | Tip güvenliği |
| Tailwind CSS | v4 | Stillendirme |
| TanStack Query | 5+ | Sunucu durum yönetimi |
| Recharts | 3 | Grafik ve görselleştirme |
| Framer Motion | — | Animasyonlar |
| Lucide React | — | İkon seti |
| Axios | — | HTTP istemcisi |

### Backend
| Teknoloji | Versiyon | Açıklama |
|---|---|---|
| NestJS | 11 | Node.js framework |
| TypeORM | — | ORM (Veritabanı yönetimi) |
| PostgreSQL | 15 | İlişkisel veritabanı |
| Docker | — | Konteyner ortamı |

---

## ✅ Gereksinimler

Projeyi çalıştırmadan önce aşağıdakilerin kurulu olduğundan emin olun:

- [Node.js](https://nodejs.org/) — 22.12+ veya uyumlu daha yeni LTS
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) — PostgreSQL için
- npm — Node.js ile birlikte gelir

> ⚠️ Bilgisayarınızda yerel PostgreSQL kuruluysa **5432 portu meşgul** olabilir.  
> Bu projede PostgreSQL Docker üzerinde **5433 portunda** çalışır, 5433 portunun da boş olduğundan emin olun.

---

## 🚀 Kurulum

### 1. Repoyu klonlayın
```bash
git clone https://github.com/alisuntur/inventory-management-system.git
cd inventory-management-system
```

### 2. Bağımlılıkları yükleyin
```bash
# Frontend
cd frontend
npm ci

# Backend
cd ../backend
npm ci
```

---

## ▶️ Çalıştırma

> Kurulum notu: Belgelenen kök dizindeki Docker Compose dosyasına bu incelemede erişilemedi. Docker komutları ve Windows başlatıcısı ilgili yapılandırma geri eklenene kadar doğrulanmış bir kurulum yolu değildir. Alternatif olarak backend ayarlarıyla uyumlu yerel PostgreSQL kullanın.

### Kolay Yol — `start.bat` (Önerilen)

Ana dizindeki `start.bat` dosyasına **çift tıklayın**.

Bu dosya otomatik olarak:
1. Docker'ın çalışıp çalışmadığını kontrol eder
2. PostgreSQL + Redis + PgAdmin konteynerlerini başlatır (`docker-compose up -d`)
3. Backend sunucusunu ayrı bir terminalde başlatır (Port: **3000**)
4. Frontend geliştirme sunucusunu ayrı bir terminalde başlatır (Port: **5173**)

> ⚠️ **Docker Desktop'ın açık ve çalışır durumda olması** gerekir.  
> Sistem tepsisinde balina ikonu **yeşil** olmalıdır.

---

### Manuel Yol

**1. Docker konteynerlerini başlatın** (ana dizinde):
```bash
docker-compose up -d
```

**2. Backend'i başlatın:**
```bash
cd backend
npm run start:dev
```

**3. Frontend'i başlatın** (yeni terminal):
```bash
cd frontend
npm run dev
```

---

## 🌐 Servis Adresleri

| Servis | URL | Açıklama |
|---|---|---|
| 🖥️ **Frontend** | http://localhost:5173 | Kullanıcı arayüzü |
| ⚙️ **Backend API** | http://localhost:3000 | REST API |
| 🐘 **PostgreSQL** | localhost:**5433** (backend yapılandırması) | Veritabanı |
| 🗄️ **PgAdmin** | http://localhost:5050 | DB yönetim paneli |

> **PgAdmin Giriş:** `admin@stitch.com` / `admin`

---

## 🗃️ Demo Verilerle Doldurma

Projeyi ilk kez çalıştırdıktan sonra veritabanını demo verilerle doldurabilirsiniz:

```bash
cd backend
npx ts-node -r tsconfig-paths/register src/seed-demo.ts
```

Bu komut şunları ekler:

| Tablo | Adet |
|---|---|
| 👥 Müşteriler | 10 (6 bireysel + 4 kurumsal) |
| 📦 Ürünler | 12 (Merinos, Padişah, Artemis, Royal) |
| 🏭 Tedarikçiler | 5 |
| 💰 Satışlar | 8 (farklı durumlarda) |
| 🛒 Satın Alma | 5 (fabrika siparişleri) |
| 💳 Ödemeler | 13 (8 tahsilat + 5 tedarikçi ödemesi) |

---

## 📁 Proje Yapısı

```
Projem/
├── frontend/               # React + Vite uygulaması
│   └── src/
│       ├── pages/          # Sayfa bileşenleri
│       ├── components/     # Yeniden kullanılabilir bileşenler
│       ├── layouts/        # Sayfa düzenleri
│       └── services/       # API servis katmanı
│
├── backend/                # NestJS uygulaması
│   └── src/
│       ├── customers/      # Müşteri modülü
│       ├── products/       # Ürün/Stok modülü
│       ├── sales/          # Satış modülü
│       ├── purchases/      # Satın alma modülü
│       ├── suppliers/      # Tedarikçi modülü
│       ├── finance/        # Finans modülü
│       └── seed-demo.ts    # Demo veri script'i
│
├── docker-compose.yml      # Belgelenen kurulum dosyası; bu incelemede bulunamadı
├── start.bat               # Tek tıkla başlatma scripti
└── README.md
```

---

## 📋 API Endpoint'leri

| Modül | Endpoint | Metotlar |
|---|---|---|
| Müşteriler | `/customers` | GET, POST, PATCH, DELETE |
| Ürünler | `/products` | GET, POST, PATCH, DELETE |
| Satışlar | `/sales` | GET, POST |
| Satın Alma | `/purchases` | GET, POST, PATCH |
| Tedarikçiler | `/suppliers` | GET, POST, PATCH, DELETE |
| Finans | `/finance` | GET (stats, history), POST (payment) |
| Dashboard | `/dashboard/overview` | GET |

---

## 📝 Notlar

- Mevcut sürüm yalnızca izole yerel demo ortamında kullanılmalıdır; gerçek müşteri veya finans verileriyle kullanılmamalıdır.
- Satış işlemlerinde transaction ve rollback mevcuttur; eşzamanlı stok ve bakiye güncellemeleri ayrıca güvence altına alınmalıdır.
- Backend ve frontend için build komutları, backend için Jest test komutları tanımlıdır. Bu dokümantasyon değişikliğinde çalıştırılmamıştır.

- Veritabanı tabloları backend başladığında **TypeORM `synchronize: true`** sayesinde otomatik oluşturulur.
- Uygulama şu an kimlik doğrulama gerektirmez (JWT entegrasyonu planlanmaktadır).

---

© 2026 Anka. Tüm Hakları Saklıdır.

## Authentication (security branch)
This revision introduces a single configured operator account with server-side opaque expiring sessions. It does not yet implement multi-user RBAC. Before starting the API, configure INVENTORY_AUTH_EMAIL and INVENTORY_AUTH_HASH (format saltHex:derivedKeyHex, using Node scryptSync with a 32-byte random salt and 64-byte output), DB_PASSWORD, and optionally DB_HOST, DB_PORT, DB_USER, DB_NAME. Generate the password hash locally and keep it outside source control. Set DB_SYNC=1 only when initializing a disposable development database; production migrations remain to be implemented. The existing UI now submits credentials to the API instead of logging passwords. Sessions expire after 30 minutes and are revoked at logout or server restart. All other API routes require a valid bearer session. Keep deployment behind HTTPS; browser sessionStorage remains vulnerable to XSS, and in-memory sessions and rate limits are single-instance only. No build or tests were run; verify login, logout, unauthorized requests, expiry and existing workflows before merge.
