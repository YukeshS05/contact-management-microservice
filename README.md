# 🚀 Cloud-Native Contact Management Microservice

![CI/CD Pipeline](https://github.com/YukeshS05/contact-management-microservice/actions/workflows/ci-cd.yml/badge.svg)
![Node.js](https://img.shields.io/badge/Node.js-20-green)
![Docker](https://img.shields.io/badge/Docker-Containerized-blue)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Orchestrated-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

A **production-ready**, cloud-native RESTful microservice for contact management — built with Node.js, MongoDB, Docker, and Kubernetes, with a fully automated CI/CD pipeline using GitHub Actions.

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js v20 |
| Framework | Express.js |
| Database | MongoDB 7.0 |
| Containerization | Docker (Multi-stage build) |
| Orchestration | Kubernetes (Minikube) |
| CI/CD | GitHub Actions |
| Testing | Jest + Supertest |

---

## 🏛️ Architecture

```
                    ┌─────────────────────────────────┐
                    │       GitHub Actions CI/CD       │
                    │  Test → Build → Push → Deploy    │
                    └────────────┬────────────────────┘
                                 │
              ┌──────────────────▼──────────────────┐
              │         Kubernetes Cluster           │
              │                                      │
              │  ┌─────────────┐  ┌──────────────┐  │
              │  │  contact-app │  │ contact-app  │  │
              │  │   Pod 1     │  │   Pod 2      │  │
              │  │ (replica)   │  │ (replica)    │  │
              │  └──────┬──────┘  └──────┬───────┘  │
              │         └────────┬────────┘          │
              │                  │                   │
              │         ┌────────▼────────┐          │
              │         │   MongoDB Pod   │          │
              │         │  (Database)     │          │
              │         └─────────────────┘          │
              └──────────────────────────────────────┘
```

---

## 📡 API Endpoints

| Method | Endpoint | Description | Status Code |
|--------|----------|-------------|-------------|
| GET | `/health` | Health check | 200 |
| GET | `/api/contacts` | Get all contacts | 200 |
| GET | `/api/contacts/:id` | Get contact by ID | 200 / 404 |
| POST | `/api/contacts` | Create new contact | 201 |
| PUT | `/api/contacts/:id` | Update contact | 200 / 404 |
| DELETE | `/api/contacts/:id` | Delete contact | 200 / 404 |

---

## 📦 Contact Schema

```json
{
  "name":    "string (required)",
  "email":   "string (required, unique)",
  "phone":   "string",
  "address": "string",
  "company": "string"
}
```

---

## 🚀 Quick Start

### Option 1: Docker Compose (Easiest)
```bash
git clone https://github.com/YukeshS05/contact-management-microservice.git
cd contact-management-microservice
docker-compose up --build
```
API available at: `http://localhost:3000`

### Option 2: Kubernetes (Minikube)
```bash
minikube start --driver=docker
minikube docker-env | Invoke-Expression
docker build -t contact-app:latest .
kubectl apply -f k8s/
minikube service contact-app-service -n contact-management --url
```

### Option 3: Run Tests
```bash
npm install
npm test
```

---

## 🔁 CI/CD Pipeline

Every push to `main` automatically:

```
Push to GitHub
      ↓
① 🧪 Run Jest Tests (9 test cases)
      ↓
② 🐳 Build Docker Image
      ↓
③ 📤 Push to Docker Hub
      ↓
✅ Done!
```

---

## 📁 Project Structure

```
contact-management-microservice/
├── 📁 .github/workflows/
│   └── ci-cd.yml                  # GitHub Actions pipeline
├── 📁 k8s/
│   ├── namespace.yaml              # K8s namespace
│   ├── configmap.yaml              # Environment config
│   ├── deployment.yaml             # App + MongoDB deployments
│   └── service.yaml                # NodePort + ClusterIP services
├── 📁 src/
│   ├── server.js                   # Express app entry point
│   ├── 📁 routes/
│   │   └── contacts.js             # API route definitions
│   ├── 📁 controllers/
│   │   └── contactController.js    # Business logic
│   └── 📁 models/
│       └── contact.js              # MongoDB schema
├── 📁 tests/
│   └── contacts.test.js            # Jest test suite (9 tests)
├── Dockerfile                      # Multi-stage Docker build
├── docker-compose.yml              # Local dev environment
└── README.md
```

---

## 🧪 Test Coverage

```
🧪 Contact Management API
  ✅ Health check returns OK
  ✅ POST - Create a contact
  ✅ GET  - Get all contacts
  ✅ GET  - Get contact by ID
  ✅ PUT  - Update a contact
  ✅ DELETE - Delete a contact
  ✅ GET  - Returns 404 for invalid ID
  ✅ POST - Fails without required fields
  ✅ POST - Fails with duplicate email

Tests: 9 passed, 9 total
```

---

## 🐳 Docker Hub

The Docker image is automatically built and pushed to Docker Hub on every push to `main`:

```bash
docker pull yukeshs04/contact-management-microservice:latest
```

---

## ☸️ Kubernetes Features

- **2 Replicas** — High availability for the contact app
- **Liveness Probe** — Auto-restarts unhealthy pods
- **Readiness Probe** — Only routes traffic to ready pods
- **ConfigMap** — Centralized environment configuration
- **ClusterIP Service** — Internal MongoDB access
- **NodePort Service** — External API access on port 30080
- **Resource Limits** — CPU and memory boundaries per pod
- **Namespaced** — Isolated under `contact-management` namespace

---

## 👨‍💻 Author

**Yukesh** — Agile Development & DevOps Project
- GitHub: [@YukeshS05](https://github.com/YukeshS05)
- Built as part of cloud-native microservices learning

---

## 📄 License

MIT License — feel free to use and modify!
