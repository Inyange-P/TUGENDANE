# TUGENDANE
### No learner left behind.

**TUGENDANE** is an AI-powered personalised learning platform designed to support secondary school students in Rwanda. It helps learners understand concepts, identify gaps in their knowledge, and build confidence through interactive, bilingual learning support.

The name *TUGENDANE* means **"Let's go together"** in Kinyarwanda, reflecting our belief that every learner deserves the support they need to succeed.

## Our Mission

To make quality, personalised education more accessible by helping students learn at their own pace, in a language they understand, without leaving anyone behind.

## Key Features

- **AI Learning Tutor:** Provides step-by-step explanations and guides students towards understanding rather than simply giving answers.
- **Kinyarwanda Translation:** Helps learners understand explanations in Kinyarwanda while retaining important academic terminology.
- **Personalised Learning:** Aims to identify knowledge gaps and adapt learning support to individual needs.
- **Misconception Detection:** Designed to identify errors in students' reasoning and help them correct misunderstandings.
- **Accessible Learning:** Built with the goal of making learning support more inclusive and accessible.

*Note: Some features are part of the planned development roadmap and are not yet fully implemented.*

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React Native, Expo |
| Programming Language | TypeScript |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Database | SQLite (initial development) |

## Getting Started

### Prerequisites

- Node.js and npm
- Python
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Inyange-P/TUGENDANE.git
cd TUGENDANE
```

### 2. Set up the frontend

```bash
npm install
npx expo start --web
```

### 3. Set up the backend

Open a separate terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```bash
pip install fastapi uvicorn python-dotenv google-genai
```

### 4. Configure the API key

Create a `.env` file inside the `backend` directory:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Never commit your API key or share your `.env` file publicly.

### 5. Start the backend

```bash
uvicorn main:app --reload
```

The backend will run at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

## Project Vision

TUGENDANE aims to move beyond traditional question-and-answer tutoring by understanding how students think, identifying where they struggle, and providing targeted support.

Our long-term vision includes:

- Curriculum-based AI learning resources.
- Personalised learning pathways.
- Teacher insights into classroom learning gaps.
- Offline access to selected learning materials.
- Expanded bilingual educational support.

## Contributing

Contributions, ideas, and feedback are welcome as the project develops.

## Developer

**Inyange Providence**

GitHub: [@Inyange-P](https://github.com/Inyange-P)

---

**TUGENDANE — No learner left behind.**
