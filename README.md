# AuraMed 🩺
**India's AI Healthcare Companion for Senior Citizens**

AuraMed is a production-grade, highly accessible healthcare platform designed specifically for elderly patients, connecting them seamlessly with their families, professional caregivers, and doctors.

## 🏗 System Architecture

The platform follows a scalable, decoupled microservices architecture:
- **Frontend (Web App)**: Next.js 16 (App Router), Tailwind CSS, PWA ready.
- **Backend (API)**: NestJS, Prisma ORM, PostgreSQL, Redis (Queues & Caching).
- **AI Engine (Python)**: FastAPI, LLM Prompt Management, OCR Vision Pipelines.

### Role-Based Access
1. **Patient Module**: Simple, voice-first, large touch targets.
2. **Doctor Portal**: Desktop-first clinical dashboard for patient tracking.
3. **Family Portal**: Remote monitoring and quick alerts.
4. **Caregiver Portal**: Task-based execution and schedule tracking.
5. **Admin Portal**: System oversight and analytics.

---

## 🚀 DevOps & Deployment

The platform is fully containerized and production-ready.

### Prerequisites
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+
- Node.js 20+ / Python 3.11+

### Running Locally with Docker
1. Clone the repository.
2. Copy environment variables: `cp .env.example .env`
3. Run `docker-compose up --build -d`
4. Access:
   - Web App: `http://localhost:3000`
   - API: `http://localhost:3001`
   - AI Engine: `http://localhost:8000`

### Deployment Strategy (AWS/GCP)
- **Frontend**: Deploy static assets to Vercel/Netlify for global CDN Edge caching.
- **Backend**: Deploy NestJS containers on AWS ECS/Fargate or GCP Cloud Run.
- **AI Engine**: Deploy FastAPI containers on GCP Cloud Run (with GPU instances for local LLM inference if needed).
- **Database**: Managed PostgreSQL (AWS RDS / GCP Cloud SQL).
- **Caching**: AWS ElastiCache / Redis Labs.

---

## 🛡 Security & Compliance
- **Auth**: JWT-based stateless authentication with strict Role-Based Access Control (RBAC).
- **Data**: Passwords hashed with bcrypt. Sensitive medical data encryption at rest.
- **API**: Rate limiting via Redis, CSRF protection, and input sanitization (helmet).
- **Secrets**: Environment variables strictly managed via CI/CD secrets (e.g., GitHub Actions, AWS Secrets Manager).

---

## ♿ Accessibility (WCAG 2.2 AA)
- High-contrast themes natively supported.
- Large typography (Geist Sans) scaling via `ClientPreferencesProvider`.
- Semantic HTML tags and aria-labels for screen reader support.
- Fully operational without a mouse (Keyboard navigation).
- Voice FAB and SOS FAB available globally for immediate vocal or emergency assistance.

---

## 🧪 Testing Strategy
- **Unit Tests**: Jest (Next.js & NestJS), PyTest (FastAPI). Run with `npm run test`.
- **E2E Tests**: Cypress / Playwright for user flows (SOS triggering, Prescription scanning).
- **AI Testing**: Pytest suite for strict prompt adherence, hallucination blocks, and schema validation.

---

## 📱 Offline First (PWA)
AuraMed is configured as a Progressive Web App (PWA). It caches critical static assets and allows local queuing of actions (like marking medicines as taken or triggering an SOS) when offline. These actions sync automatically with the NestJS backend via Background Sync API when connectivity is restored.

---

## 🆘 Smart SOS System
- **1-Tap Activation**: Large, pulsating global FAB accessible from any patient screen.
- **Grace Period**: 5-second countdown to prevent accidental triggers.
- **Resolution**: Secure logging and clinical resolution via Doctor/Admin portals.
- **Medical Profile**: Instant access to allergies and current medicines for first responders.
