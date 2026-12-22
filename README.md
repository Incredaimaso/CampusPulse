# CampusPulse

At universities like Graphic Era, notices and complaints are spread across
WhatsApp groups and paper forms. Deadlines slip and complaints get ignored.
We're building one web app for students, club organizers and admins to fix that.

## What it will do

### Black Hole (issue reports)
We call it Black Hole for fun, because that's where most complaints seem to go.
Here, admins get notified. You add a photo and follow the ticket until it's fixed.
To stop spam, we'll check for duplicates, use Student ID trust points and add
short cooldowns.

### Club attendance
Scan the event's QR code (it expires and needs a password). Your attendance
is saved and you can download a certificate.

### Lost & Found
Post what you lost or found, and blur the photo if you want. Pickup details show
only after verification, so you don't have to share your phone number.
Returning an item by QR gets you +1 Karma.

### Search
Notices, hackathon posts and files in one place.

## Built with
Next.js and Tailwind on the front, FastAPI and MongoDB Atlas behind it.
Files are stored in Telegram through our backend. Login uses JWT with student,
organizer and admin roles. We'll host on Vercel and Render.

We picked Gemini to tag uploads, catch incomplete or duplicate tickets and check
Lost & Found answers. It returns structured JSON and has a free tier.

## Status
Just started. There's no working code yet; setup steps will come from week 2.
