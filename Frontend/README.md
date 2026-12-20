# Pratiksha Deshmukh — Full Stack Java Developer Portfolio

A responsive, recruiter-friendly developer portfolio built with **HTML5, CSS3, JavaScript**, and a **Spring Boot + MySQL** contact REST API backend.

---

## Project Structure

```text
Portfolio/
├── index.html          # Main single-page portfolio (Hero, About, Skills, Projects, Education, Achievements, Resume, Contact)
├── portfolio.html      # Synced entry copy of index.html
├── skills.html         # Dedicated Technical Skills view
├── projects.html       # Dedicated Featured Projects view
├── contact.html        # Dedicated Contact view
├── config.js           # Centralized personal profile, links, skills, projects & API URL config
├── styles.css          # Premium dark theme (black/navy + purple/blue/cyan gradients) + light mode + print resume CSS
├── script.js           # Theme toggle, scroll progress, filters, resume modal/PDF print, Spring Boot API integration
├── vercel.json         # Static deployment config for Vercel
└── backend/            # Spring Boot 3 (Java 17) + MySQL + SMTP Contact REST API
    ├── pom.xml
    ├── Dockerfile
    ├── .env.example
    └── src/
```

---

## 1. Personalize Your Details (`config.js`)

All configurable personal details are intentionally kept in `config.js` (no fabricated links or certificates):
- `profile.photoUrl`: Add your photo path (e.g. `"assets/profile.jpg"`)
<<<<<<< HEAD
- `profile.resumePdfUrl`: Set this to a PDF URL or Google Drive share link. **Download Resume** opens the preview with a download button; if left empty, it opens the print-ready Resume modal and triggers Print-to-PDF.
=======
- `profile.resumePdfUrl`: Add your resume PDF path (e.g. `"assets/Pratiksha_Deshmukh_Resume.pdf"`). If left empty, **Download Resume** opens the print-ready Resume modal and triggers Print-to-PDF.
>>>>>>> d64cca5f59f0473610505f6e17e5bfd8e753df5a
- `contact.email`, `contact.linkedin`, `contact.github`, `contact.location`
- `contact.apiBaseUrl`: Set to `"http://localhost:8080"` locally or your Render backend URL in production
- `projects[*].githubUrl`, `projects[*].liveUrl`, `projects[*].screenshotUrl`
- `education[0].period`: Add your B.Tech passing year
- `experienceAndAchievements`: Add verified internships, certifications, workshops, or college events

---

## 2. Run the Frontend Locally

Because `index.html`, `styles.css`, `config.js`, and `script.js` are standard static web files, you can serve them locally with any static server:

```bash
npx serve .
```
Or open `index.html` using the VS Code **Live Server** extension (`http://127.0.0.1:5500`).

---

## 3. Run the Spring Boot + MySQL Backend Locally

### Prerequisites
- Java 17+ (`jdk-17`)
- Apache Maven 3.9+
- MySQL 8+ running locally

### Configure Environment Variables
Copy `backend/.env.example` and export the variables (never commit real passwords):

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/portfolio_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:ALLOWED_ORIGINS="http://localhost:5500,http://127.0.0.1:5500,http://localhost:3000"
```

Optional email notifications (for example with a Gmail App Password):
```powershell
$env:MAIL_ENABLED="true"
$env:MAIL_HOST="smtp.gmail.com"
$env:MAIL_PORT="587"
$env:MAIL_USERNAME="your_email@gmail.com"
$env:MAIL_PASSWORD="your_app_password"
$env:MAIL_TO="your_email@gmail.com"
```

### Start & Test Backend
```bash
cd backend
mvn test
mvn spring-boot:run
```

API endpoints:
- `GET /api/health` → Service status check
- `POST /api/contact` → Validates `{ fullName, email, subject, message }`, stores in MySQL `contact_messages` table, and sends optional email notification.

---

## 4. Deployment

### Frontend on Vercel
1. Push this repository to GitHub.
2. Import the repository in **Vercel** with the root directory set to `.` (no build command needed).
3. Update `contact.apiBaseUrl` in `config.js` to your live Render backend URL.

### Backend on Render
1. Create a new **Web Service** on **Render** pointing to the `backend/` root directory (Render will auto-detect `backend/Dockerfile`).
2. Provision a managed MySQL database (e.g., Railway / Aiven / TiDB Cloud / PlanetScale-compatible MySQL) and set these **Environment Variables** in Render:
   - `PORT=8080`
   - `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`
   - `ALLOWED_ORIGINS=https://your-portfolio.vercel.app`
   - `MAIL_ENABLED`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_TO`
<<<<<<< HEAD


Backend run cmd
   mvn spring-boot:run
=======
>>>>>>> d64cca5f59f0473610505f6e17e5bfd8e753df5a
