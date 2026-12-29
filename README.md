# BriefReady

### AI-Powered Website Requirement Analysis and Project Planning Platform

BriefReady helps clients and freelancers turn informal website ideas into structured, actionable project briefs. It uses AI to identify requirements, highlight missing information, generate clarification questions, and recommend useful website features.

The platform also connects clients with freelancers and provides a gallery of website templates for project inspiration.

---

## Features

### 1. AI Website Requirement Analysis
- Analyse natural-language website requests.
- Identify confirmed requirements.
- Detect unclear, missing, and vague information.
- Preserve source phrases for confirmed and unclear requirements.
- Generate clarification questions with priorities.
- Create a structured project brief.

### 2. Editable Final Brief
- Review and edit project requirements.
- Manage clarification questions.
- Add, edit, and remove project priorities.
- View deliverables and unresolved requirements.
- Export the final brief as a PDF.

### 3. Smart Website Template Gallery
- Browse website templates.
- View individual template details.
- Explore templates for website design inspiration.

### 4. Client and Freelancer Modes
- Browse published freelancer profiles.
- Publish and manage freelancer profiles.
- Store and retrieve shared freelancer profile information through Supabase.

### 5. AI Website Feature Recommendations
- Generate website feature suggestions based on project descriptions.
- Display recommendation titles, descriptions, and reasons.
- Help clients discover features they may not have considered.

---

## Improvements Implemented After Round 2

The following three improvements were selected for Round 3:

**Improvement 1 — Smart Website Template Gallery**

Introduced a template gallery with individual template detail pages to help users explore website design ideas.

**Improvement 2 — Client and Freelancer Modes**

Introduced separate workflows for clients searching for freelancers and freelancers publishing their profiles.

**Improvement 3 — Intelligent Website Feature Recommendations**

Introduced AI-powered recommendations that suggest relevant website features based on the user's project description.

---

## Technology Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- jsPDF

### Backend
- Python
- FastAPI
- Groq API
- Pydantic
- Uvicorn

### Database and Authentication
- Supabase
- Supabase JavaScript Client
- Supabase Anonymous Authentication

---

## Technical Architecture

BriefReady follows a frontend-backend architecture.

```text
                 USER
                  |
                  v
          REACT FRONTEND
             (Vite)
                  |
          -----------------
          |       |       |
          v       v       v
       Analyse  Feature  Freelancer
        API     Ideas     Profiles
          |       |       |
          v       v       v
             FASTAPI
             BACKEND
                  |
             GROQ API
                  |
          AI-generated results

       REACT FRONTEND
              |
              v
           SUPABASE
              |
       Shared Freelancer
             Profiles
```

### Requirement Analysis Flow

1. The user enters a website project description.
2. The frontend sends the description to the FastAPI backend.
3. The backend requests structured analysis from Groq.
4. Pydantic validates the returned data.
5. Custom validation checks the analysis.
6. The validated response is returned to the frontend.
7. The user reviews and edits the generated brief.
8. The final brief can be exported as a PDF.

### Feature Recommendation Flow

1. The user provides a project description.
2. The frontend sends it to the recommendations endpoint.
3. The backend generates relevant suggestions using Groq.
4. The response is validated and returned.
5. The frontend displays the recommended features.

### Freelancer Profile Flow

1. A freelancer publishes their profile.
2. The profile is stored in Supabase.
3. Other users can browse published profiles.
4. Supabase provides shared persistent storage.

---

## Project Structure

```text
BriefReady/
|
|-- backend/
|   |-- app/
|   |   |-- api/
|   |   |-- schemas/
|   |   |-- services/
|   |   |-- validators/
|   |   |-- main.py
|   |
|   |-- tests/
|   |-- requirements.txt
|   |-- .env.example
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- lib/
|   |   |-- pages/
|   |   |-- App.jsx
|   |
|   |-- package.json
|   |-- .env.example
|
|-- .gitignore
|-- render.yaml
|-- README.md
```

---

## Getting Started

### Prerequisites

Install the following:

- Python 3.10 or later
- Node.js and npm
- Git
- A Groq API key
- A Supabase project

### 1. Clone the Repository

```bash
git clone https://github.com/nakshathranaidu183-cmd/-BriefReady.git
cd -BriefReady
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

The backend will run at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
VITE_API_URL=http://127.0.0.1:8000
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Start the frontend:

```bash
npm run dev
```

The frontend will run at the local URL displayed by Vite, normally:

`http://localhost:5173`

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome and status |
| GET | `/health` | Health check |
| POST | `/api/analyse` | Analyse website requirements |
| POST | `/api/recommendations` | Generate website feature recommendations |

Interactive API documentation is available at `/docs`.

---

## Testing

The backend uses pytest and FastAPI TestClient.

Run the backend tests from the backend directory:

```bash
pytest tests/ -v
```

The test suite covers requirement analysis, validation, and Groq service behaviour.

---

## Deployment

### Frontend
- Platform: Vercel
- Build command: `npm run build`
- Root directory: `frontend`

### Backend
- Platform: Render
- Root directory: `backend`
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Health check: `/health`

Configure the required environment variables in the respective deployment platforms. Never commit actual API keys or secret credentials.

---

## Future Roadmap

Potential future improvements include:

- More website templates and categories.
- Advanced freelancer search and filtering.
- Freelancer ratings and reviews.
- Direct client-freelancer communication.
- Improved project collaboration tools.
- More detailed AI-generated project planning.
- Enhanced project tracking and progress monitoring.

---

## Team

BriefReady was developed collaboratively as a hackathon project.

---

## License

This project was developed for hackathon purposes.