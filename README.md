# ResumeAI 🌸

ResumeAI is an open-source, AI-powered **Resume Analyzer and ATS (Applicant Tracking System) Optimizer** built for students, job seekers, and recruiters. Using **Gemini 1.5 Flash** and a sleek, modern, glassmorphic layout styled in soft pinks, ResumeAI scores resumes, cross-references target job descriptions, isolates critical keyword gaps, and recommends detailed, actionable, section-by-section improvements.

---

## 🎨 Design Theme & UI
* **Soft Pink Aesthetic**: Premium, recruiter-friendly layouts built around pastel pinks, rose glows, and warm whites.
* **Glassmorphism panels**: Translucent cards featuring custom blur backdrops, thin white borders, and glowing shadows.
* **Aggregated Statistics**: Score meters, averages, and historical run trackers.
* **Micro-Animations**: Hover elevations, float cycles, and animated progress trackers.
* **Responsive Layouts**: Designed to adapt seamlessly across desktop, tablet, and mobile layouts.

---

## 🚀 Features

1. **Upload Resume**: Supports drag-and-drop or file browser uploads of **PDF** and **Word (DOCX)** resumes.
2. **Resume Parsing**: Clean server-side text extraction using `pdfplumber` and `python-docx`.
3. **ATS Score Analysis**: Scores general format compatibility, typography guidelines, and content impact.
4. **Job Description Matching**: Provides a percentage match scoring compatibility against target job descriptions.
5. **Missing Keyword Detection**: Scans the target job description to identify industry-specific terms and frameworks missing from the resume.
6. **Skill Gap Analysis**: Compares identified strengths side-by-side with recommended skills to acquire.
7. **Actionable AI Suggestions**: Tailored bullet points suggesting updates for your Summary, Work Experience, Projects, and Skills.
8. **Interactive User Dashboard**: Tracks previous evaluations, showing historical scans, average score milestones, and high scores.
9. **Download PDF Report**: Generates formatted, printer-ready assessment reports.
10. **Dual API Fallback Mode**: Instantly switches to local mock simulations using HTML5 `localStorage` if the Python backend is offline or the Gemini API key isn't provided.

---

## 🛠️ Tech Stack

* **Frontend**: React (Vite, JS), Tailwind CSS (Glassmorphic utilities, Outfit/Inter typography), Lucide Icons
* **Backend**: Flask (Python 3.x), Flask-CORS (Cross-Origin Resource Sharing)
* **AI Engine**: Gemini 1.5 Flash API (`google-generativeai` SDK)
* **Database**: SQLite3 (Local file-based SQL store)
* **Parsing Utilities**: `pdfplumber` (PDF) and `python-docx` (DOCX)

---

## 📂 Project Directory Structure

```
ResumeAI/
├── backend/
│   ├── .env.example        # Environment variable template
│   ├── app.py              # Flask server and main REST endpoints
│   ├── database.py         # SQLite tables initialization & helper operations
│   ├── parser.py           # Text extraction logic for PDF & DOCX
│   ├── gemini_analyzer.py  # Gemini AI API request and prompt engineering
│   └── requirements.txt    # Python package dependencies
├── frontend/
│   ├── package.json        # Node.js configuration and dependencies
│   ├── vite.config.js      # Vite dev settings & API routing proxy
│   ├── tailwind.config.js  # Theme extensions & custom pink color mapping
│   ├── postcss.config.js   # Style processor configurations
│   ├── index.html          # Web application shell (loads Outfit & Inter Google Fonts)
│   └── src/
│       ├── main.jsx        # App mounting entrypoint
│       ├── index.css       # Tailwind directives & glass panels stylesheets
│       ├── App.jsx         # App view controller & offline fallback state machine
│       └── components/
│           ├── Dashboard.jsx       # Layout metrics, CTAs, and scan logs
│           ├── UploadZone.jsx      # Drag-drop inputs, form validation, and spinners
│           ├── AnalysisReport.jsx  # Score rings, pills lists, tabs, and print hooks
│           ├── Navbar.jsx          # Header links and API health indicator
│           └── Footer.jsx          # Copyright guidelines and license notes
├── LICENSE                 # MIT Open-Source license
└── README.md               # Master project documentation
```

---

## ⚙️ Installation & Setup

Follow these steps to clone, configure, and run the project locally.

### 1. Prerequisites
Ensure you have the following installed on your machine:
* [Python 3.8+](https://www.python.org/downloads/)
* [Node.js v16+](https://nodejs.org/)
* A Gemini API key (optional, get one from [Google AI Studio](https://aistudio.google.com/))

---

### 2. Backend Setup (Flask)

1. Open your terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a Python virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   * **Windows (CMD/PowerShell)**:
     ```powershell
     .\venv\Scripts\activate
     ```
   * **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

4. Install the required packages:
   ```bash
   pip install -r requirements.txt
   ```

5. Setup environment variables:
   * Copy the example configuration:
     ```bash
     cp .env.example .env
     ```
   * Open `.env` and add your **Gemini API Key**:
     ```env
     GEMINI_API_KEY=your_actual_gemini_api_key_here
     ```

6. Start the Flask server:
   ```bash
   python app.py
   ```
   *The server will start running at `http://127.0.0.1:5000/`.*

---

### 3. Frontend Setup (Vite + React)

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install the node packages:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The app will boot up locally at `http://localhost:5173/`.*

4. Open `http://localhost:5173/` in your web browser.

---

## 🔮 Future Enhancements
* **Advanced Resume Builder**: Generate PDF resumes directly from the suggestions within the app.
* **Multiple Job Tracking**: Connect assessments to specific applications and job boards.
* **Keyword Autocomplete**: Suggest alternative words based on standard industry mappings.
* **Bulk Recruiter Uploads**: Allow recruiters to scan 50+ candidate files concurrently.

---

## 📄 License
This project is licensed under the **MIT License**. Check the [LICENSE](LICENSE) file for details.
