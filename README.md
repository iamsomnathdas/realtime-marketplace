<div align="center">

# 🛒 Real-Time Marketplace

### Buy, sell, and chat — in real time.

A full-stack marketplace with **live WebSocket chat**, **JWT security**, and a modern
**React 19 + Django 6** stack. Clone it, seed it with demo data, and you have a working
marketplace in under five minutes.

[![CI](https://github.com/iamsomnathdas/realtime-marketplace/actions/workflows/ci.yml/badge.svg)](https://github.com/iamsomnathdas/realtime-marketplace/actions/workflows/ci.yml)
![Python](https://img.shields.io/badge/Python-3.12+-3776AB?logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-6-092E20?logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/DRF-REST_API-red)
![Channels](https://img.shields.io/badge/Django_Channels-WebSocket-black)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![styled-components](https://img.shields.io/badge/styled--components-6-DB7093?logo=styledcomponents&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow)

[Features](#-features) · [Quick Start](#-quick-start) · [API](#-api-reference) · [Architecture](#%EF%B8%8F-architecture) · [Contributing](#-contributing)

</div>

---

## 📖 Overview

Real-Time Marketplace is a full-stack web application that combines **REST APIs**, **JWT authentication**, and **WebSocket-based real-time messaging** to connect buyers and sellers.

Built with **Django REST Framework**, **Django Channels (ASGI/Daphne)** and **React**, it ships everything a small marketplace needs:

| | |
|---|---|
| 🛍️ **Listings** | Create, browse, edit and delete items with image uploads and category filtering |
| 💬 **Live chat** | Buyer ↔ seller messaging over WebSockets — no page refreshes, ever |
| 👀 **Live presence** | See how many people are viewing an item *right now* |
| ⭐ **Watchlist** | Save items you're interested in, with a dedicated Watchlist page |
| 📊 **Seller dashboard** | Stats for conversations, unread messages, views and sales value |
| 🔐 **Real security** | JWT auth with refresh-token blacklisting, owner-only mutations, env-driven settings |

**Who is this for?**

- 🎓 Developers learning **Django Channels** or full-stack architecture
- 🚀 A ready-made starting point for classifieds / local-trading platforms
- 🧩 A reference implementation of REST + WebSocket in one Django project

---

## ✨ Features

### 🔐 Authentication
- User registration & JWT login
- JWT refresh tokens with **blacklisting on logout**
- User profile: view & update

### 📦 Items
- Full CRUD with **owner-only edit/delete**
- Category browsing & unsold-item filtering
- Image upload (via Pillow)
- **Watchlist** — toggle + dedicated page

### 💬 Conversations & Chat
- Start a conversation with any seller
- Conversation list, details, delete
- **Real-time messaging** over Django Channels
- Multiple chat rooms, one WebSocket per conversation

### ⚡ Real-Time Extras
- **Live viewer count** per item via `/ws/items/<id>/`
- WebSocket auth with JWT tokens

### 📊 Dashboard
- Aggregated stats: conversations, unread messages, item views, sales value
- My listed items at a glance

### 🛡️ Security
- Password hashing
- Protected API endpoints
- Owner-only item editing & deletion
- Refresh token blacklisting
- Environment-driven settings (`SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS` via `.env`)

---

## 🚀 Quick Start

### 1️⃣ Clone

```bash
git clone https://github.com/iamsomnathdas/realtime-marketplace.git
cd realtime-marketplace
```

### 2️⃣ Backend

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux / Mac
python3 -m venv venv
source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo        # optional: fills the marketplace with demo data
python manage.py runserver        # → http://127.0.0.1:8000
```

### 3️⃣ Frontend

```bash
cd frontend
npm install
npm run dev
```

### 4️⃣ Environment

```bash
cp .env.example .env
```

| Variable | Purpose |
|----------|---------|
| `SECRET_KEY` | Django secret key (required in production) |
| `DEBUG` | `True` / `False` |
| `ALLOWED_HOSTS` | Comma-separated hosts |
| `REDIS_URL` | Optional — enables the Redis channel layer for multi-worker deployments |

### 🎭 Demo accounts

`python manage.py seed_demo` creates 6 categories, 13 items with generated placeholder images, and 3 demo users:

| Username | Password |
|----------|----------|
| `maya` | `DemoPass123!` |
| `arjun` | `DemoPass123!` |
| `lena` | `DemoPass123!` |

---

## 📸 Screenshots

> Add your screenshots to a `screenshots/` folder and update the paths below.

| Home / Item Listing | Item Detail |
|:---:|:---:|
| ![Home Page](./screenshots/HomePage.png) | ![Item Detail](./screenshots/ItemDetail.png) |
| **Dashboard** | **Live Chat** |
| ![Dashboard](./screenshots/Dashboard.png) | ![Chat](./screenshots/Chat.png) |

---

## 🏗️ Architecture

```text
┌─────────────────┐
│ React 19 + Vite │
│ styled-components│
└───┬─────────┬───┘
    │ Axios   │ WebSocket
    │ REST    │ (Channels)
    ▼         ▼
┌─────────────────────┐
│ Django 6 (ASGI)     │
│ DRF + Channels      │
│ Daphne              │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│ SQLite              │
│ (Redis channel layer│
│  optional)          │
└─────────────────────┘
```

### Project Structure

```text
realtime-marketplace/
├── backend/
│   ├── core/           # Auth, profile, serializers, views
│   ├── item/           # Items, categories, watchlist, item presence consumer
│   ├── dashboard/      # Dashboard stats API
│   ├── conversation/   # Conversations + chat consumer
│   ├── backend/        # settings.py, asgi.py, routing
│   └── manage.py
├── frontend/           # React 19 + Vite + styled-components
│   └── src/
│       ├── components/ # Reusable UI (Navbar, ItemCard, …)
│       ├── pages/      # One folder per page, styles co-located
│       ├── layouts/    # Dashboard & main layouts
│       └── styles/     # GlobalStyle.jsx (reset, variables, theme)
├── .github/workflows/  # CI: Django + React build & test
└── README.md
```

---

## 🔌 API Reference

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup/` | Register a new user |
| POST | `/api/auth/login/` | Obtain JWT tokens |
| POST | `/api/auth/refresh/` | Refresh access token |
| POST | `/api/auth/logout/` | Blacklist refresh token |
| GET | `/api/auth/profile/` | Get profile |
| PUT | `/api/auth/profile/` | Update profile |

### Items & Watchlist

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items/` | List all items |
| POST | `/api/items/` | Create item |
| GET | `/api/items/<id>/` | Item details |
| PUT / PATCH | `/api/items/<id>/` | Update item (owner only) |
| DELETE | `/api/items/<id>/` | Delete item (owner only) |
| GET | `/api/items/categories/` | List categories |
| GET | `/api/items/watchlist/` | Current user's watched items |
| POST | `/api/items/<id>/watchlist/` | Toggle watch status |

### Dashboard & Conversations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/` | User items & marketplace stats |
| GET | `/api/conversations/` | List conversations |
| POST | `/api/conversations/start/` | Start a conversation |
| GET | `/api/conversations/<id>/` | Conversation details |
| DELETE | `/api/conversations/<id>/` | Delete conversation |

### WebSocket

| Endpoint | Description |
|----------|-------------|
| `ws://…/ws/conversations/<id>/` | Live chat for a conversation |
| `ws://…/ws/items/<id>/` | Live viewer count for an item |

---

## 🛠️ Tech Stack

| Layer | Tools |
|-------|-------|
| **Backend** | Python 3.12+, Django 6, Django REST Framework, Django Channels 4, Daphne (ASGI), Simple JWT, Pillow |
| **Frontend** | React 19, Vite, React Router 7, styled-components 6 (zero CSS files), Axios, Heroicons |
| **Real-Time** | Django Channels WebSockets, in-memory channel layer (Redis optional via `REDIS_URL`) |
| **Database** | SQLite (dev) |
| **CI** | GitHub Actions — Django + React build & test on every push/PR |

---

## 🧪 API Testing

The API can be tested using:

- Postman
- Insomnia
- DRF Browsable API

---

## 🔮 Roadmap

- [ ] Image compression
- [ ] Reviews & ratings
- [ ] Notifications
- [ ] Payment gateway
- [ ] Elasticsearch search
- [ ] Docker deployment
- [ ] Cloud deployment (GCP / AWS)

---

## 🤝 Contributing

Contributions are what make open source great — pull requests are welcome!

1. **Fork** the repository
2. **Create** your feature branch
   ```bash
   git checkout -b feature/new-feature
   ```
3. **Commit** your changes
   ```bash
   git commit -m "Add new feature"
   ```
4. **Push** and open a **Pull Request**
   ```bash
   git push origin feature/new-feature
   ```

---

## 👨‍💻 Author

### Somnath Das

[![GitHub](https://img.shields.io/badge/GitHub-buildwithsomnath-181717?logo=github)](https://github.com/buildwithsomnath)

---

## ⭐ Support

If this project helped you, consider:

⭐ **Starring** the repository — it helps others discover it

🍴 **Forking** it for your own marketplace

📢 **Sharing** it with someone learning Django Channels

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

Made with ❤️ by [Somnath Das](https://github.com/buildwithsomnath)

</div>
