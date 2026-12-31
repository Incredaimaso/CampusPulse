# Backend

FastAPI server will go here. It will talk to MongoDB Atlas, Telegram (for files)
and Gemini. Nothing built yet.

## Planned Notes (for Week 4+)

### Secure QR Attendance
- Sign each 20-second rotating student QR pass with a server-side **HMAC/JWT secret** (`student_id` + `event_id` + 20s time slot) instead of writing a new QR row to MongoDB every 20s.
- Allow a small clock-drift window (~5s) on verification and enforce a unique `(student_id, event_id)` index in MongoDB to reject duplicate/screenshot scans automatically.
- Support multiple authorized co-organizers/volunteers as scanners per event so entry lines stay fast.
- Log who confirmed attendance and when (audit trail).

### File Storage & Privacy
- Proxy Telegram Bot API files through a FastAPI route so the bot token is never exposed to the frontend (compress images on upload; Bot API `getFile` caps downloads at 20 MB).
- Store consented profile photos only (no unnecessary storage of college ID images) and require re-verification if a student changes their photo.

