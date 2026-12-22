# CampusPulse

Report campus problems, prove club attendance and recover lost items without sharing your number.

## About

CampusPulse is a web app for students, club organizers, and campus admins at universities like Graphic Era (ages 18–25). Notices and complaints currently sit across WhatsApp groups and paper forms, so deadlines slip and issues get lost.

## Core Features

- **Black Hole:** Where complaints usually vanish. Ours notifies admins. Attach a photo and track it until it's fixed. Duplicate checks, Student ID trust points, and cooldowns limit spam.
- **Club Attendance:** Scan a timed, password-protected QR. Keep your history and download certificates.
- **Lost & Found:** Lost, Found, and Returned boards, optional blurring, verified pickup, and +1 Karma for QR returns.
- **Search:** Find notices, hackathon posts, and files stored in Telegram, indexed in MongoDB.

## AI Integration

Google Gemini tags uploads, flags incomplete or duplicate tickets, and checks Lost & Found answers—chosen for structured JSON output and its free tier.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js, Tailwind CSS |
| **Backend** | FastAPI (Python) |
| **Database** | MongoDB Atlas |
| **File Storage** | Telegram Bot API (proxied via backend) |
| **AI** | Google Gemini API |
| **Auth** | JWT role-based auth (Student, Organizer, Admin) |
| **Deployment** | Vercel (frontend) & Render (backend) |

## Setup — coming soon

Project scaffolding is complete. Local setup instructions, environment variables, and API docs will be added starting Week 2.

## Project Structure

```text
CampusPulse/
├── frontend/     # Next.js + Tailwind CSS app (coming soon)
├── backend/      # FastAPI + MongoDB + Telegram/Gemini API service (coming soon)
├── .gitignore
└── README.md
```
