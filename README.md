# 🛒 Real-Time Marketplace
<div align="center">

![Python](https://img.shields.io/badge/Python-3.10+-blue.svg)
![Django](https://img.shields.io/badge/Django-5.x-green.svg)
![DRF](https://img.shields.io/badge/DRF-REST_API-red.svg)
![Channels](https://img.shields.io/badge/Django_Channels-WebSocket-black.svg)
![React](https://img.shields.io/badge/React-Frontend-blue.svg)
![SQLite](https://img.shields.io/badge/SQLite-Database-lightgrey.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

### Buy, Sell and Chat in Real Time

A full-stack online marketplace where buyers and sellers can securely list items, discover products, and communicate instantly through live chat.

</div>

---

## 📖 Overview

Real-Time Marketplace is a full-stack web application that combines **REST APIs**, **JWT authentication**, and **WebSocket-based real-time messaging** to connect buyers and sellers.

The system is built with **Django REST Framework**, **Django Channels** and **React**, and provides:

- Secure User Authentication
- Item Listing & Management
- Category-based Browsing
- Seller Dashboard
- Conversations between Buyers and Sellers
- Live Chat with Multiple Rooms

This project is designed for:

- Students & Learners of Full-Stack Development
- Developers exploring Django Channels
- Small Online Marketplaces
- Classified / Local Trading Platforms

---

# ✨ Features

## 🔐 Authentication

- User Registration
- JWT Login
- JWT Refresh Token
- Logout (Refresh Token Blacklisting)
- User Profile
- Update Profile

## 📊 Dashboard

- User Dashboard
- My Listed Items
- Marketplace Statistics

## 📦 Items

- Create, View, Update and Delete Items
- Item Detail View
- Categories API
- Image Upload
- Unsold Item Filtering

## 💬 Conversations

- Start Conversation with a Seller
- Conversation List
- Conversation Details
- Delete Conversation

## ⚡ Real-Time Chat

- Django Channels
- WebSocket Communication
- Live Messaging
- Multiple Chat Rooms

## 🛡️ Security

- JWT Authentication
- Password Hashing
- Protected API Endpoints
- Owner-only Item Editing
- Owner-only Item Deletion

---

# 🏗️ System Architecture

```text
┌─────────────────┐
│ React Frontend  │
└───┬─────────┬───┘
    │ Axios   │ WebSocket
    │ REST    │
    ▼         ▼
┌─────────────────────┐
│ Django REST API     │
│ + Django Channels   │
│ (ASGI)              │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│ SQLite Database     │
└─────────────────────┘
```

---

# 📸 Screenshots

> Add your screenshots to a `screenshots/` folder and update the paths below.

## Home / Item Listing

![Home Page Screenshot](./screenshots/HomePage.png)

## Item Detail

![Item Detail Screenshot](./screenshots/ItemDetail.png)

## Dashboard

![Dashboard Screenshot](./screenshots/Dashboard.png)

## Live Chat

![Chat Screenshot](./screenshots/Chat.png)

---

# 📂 Project Structure

```text
realtime-marketplace/
│
├── backend/
│   │
│   ├── core/
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── item/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── dashboard/
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── conversation/
│   │   ├── consumers.py
│   │   ├── routing.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── backend/
│   │   ├── settings.py
│   │   ├── asgi.py
│   │   └── urls.py
│   │
│   └── manage.py
│
└── README.md
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/dassomnath99/Online-Marketplace-RTC.git

cd Online-Marketplace-RTC
```

---

# Backend Setup

## Create Virtual Environment

### Windows

```bash
python -m venv venv

venv\Scripts\activate
```

### Linux/Mac

```bash
python3 -m venv venv

source venv/bin/activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

If `requirements.txt` doesn't exist yet:

```bash
pip install django djangorestframework djangorestframework-simplejwt pillow channels python-dotenv
```

---

## Run Migrations

```bash
python manage.py makemigrations

python manage.py migrate
```

---

## Create Superuser

```bash
python manage.py createsuperuser
```

---

## Start Backend

```bash
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000
```

---

# 🔌 API Endpoints

## Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup/` | Register a new user |
| POST | `/api/auth/login/` | Obtain JWT tokens |
| POST | `/api/auth/refresh/` | Refresh access token |
| POST | `/api/auth/logout/` | Blacklist refresh token |
| GET | `/api/auth/profile/` | Get profile |
| PUT | `/api/auth/profile/` | Update profile |

## Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/` | User items & marketplace stats |

## Items

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items/` | List all items |
| POST | `/api/items/` | Create item |
| GET | `/api/items/<id>/` | Item details |
| PUT / PATCH | `/api/items/<id>/` | Update item (owner only) |
| DELETE | `/api/items/<id>/` | Delete item (owner only) |
| GET | `/api/items/categories/` | List categories |

## Conversations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/conversations/` | List conversations |
| POST | `/api/conversations/start/` | Start a conversation |
| GET | `/api/conversations/<id>/` | Conversation details |
| DELETE | `/api/conversations/<id>/` | Delete conversation |

## WebSocket

```text
ws://127.0.0.1:8000/ws/chat/<conversation_id>/
```

---

# 🛠️ Tech Stack

## Backend

- Python
- Django
- Django REST Framework
- Django Channels
- Simple JWT
- Pillow

## Frontend

- React
- Axios
- React Router
- Tailwind CSS

## Database

- SQLite

---

# 🧪 API Testing

The API can be tested using:

- Postman
- Insomnia
- DRF Browsable API

---

# 🔮 Future Improvements

- Image Compression
- Wishlist
- Reviews & Ratings
- Notifications
- Payment Gateway
- Elasticsearch Search
- Redis Channel Layer
- Docker Deployment
- CI/CD Pipeline
- Cloud Deployment (GCP/AWS)

---

# 🤝 Contributing

Contributions are welcome.

1. Fork repository
2. Create branch

```bash
git checkout -b feature/new-feature
```

3. Commit

```bash
git commit -m "Added feature"
```

4. Push

```bash
git push origin feature/new-feature
```

5. Create Pull Request

---

# 👨‍💻 Author

### Somnath Das

GitHub:

https://github.com/buildwithsomnath

---

# 📜 License

This project is licensed under the MIT License.

---

# ⭐ Support

If you found this project helpful:

⭐ Star the repository

🍴 Fork the project

📢 Share with others

---

<div align="center">

Made with ❤️ by Somnath Das

</div>
