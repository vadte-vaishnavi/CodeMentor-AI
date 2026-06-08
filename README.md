# CodeMentor AI - Complete SaaS Platform

An AI-powered coding mentor platform that helps students become software engineers through personalized learning, AI code reviews, interview preparation, and career guidance.

## Project Overview

**Website**: [codementor-ai.com](https://codementor-ai.com)  
**GitHub**: [CodeMentor-AI](https://github.com/codementor-ai)  
**Version**: 1.0.0

### Features

- � **Smart Code Reviews** - Detect bugs, improve performance, and clean up your code in one click.
- 🎤 **Interview Practice** - Train for real developer interviews with instant feedback and scoring.
- 📄 **ATS Resume Checker** - Optimize your resume for applicant tracking systems and land more interviews.
- 🗺️ **Personal Learning Roadmap** - Follow a guided path for DSA, frontend, backend, and career growth.
- 🤖 **AI Code Analysis** - Automatic code review with bug detection
- 💬 **AI Doubt Solver** - ChatGPT-style programming assistance
- 📊 **GitHub Analyzer** - Profile quality assessment
- 🏆 **Leaderboard System** - Global rankings and badges
- 📈 **Progress Tracking** - Detailed analytics and insights

## Technology Stack

### Frontend
- React 18
- Tailwind CSS
- React Router v6
- Axios
- Zustand (State Management)
- Framer Motion (Animations)
- Chart.js (Analytics)

### Backend
- FastAPI
- Python 3.10+
- SQLAlchemy ORM
- PostgreSQL
- JWT Authentication
- Pydantic

### AI Integration
- Google Gemini API
- OpenAI API

### Deployment
- Frontend: Vercel
- Backend: Railway / Render
- Database: PostgreSQL (Supabase / AWS RDS)

## Project Structure

```
LogicAI/
├── backend/
│   ├── app/
│   │   ├── api/              # API endpoints
│   │   ├── models/           # Database models
│   │   ├── schemas/          # Pydantic schemas
│   │   ├── services/         # Business logic
│   │   ├── repositories/     # Data access layer
│   │   ├── middleware/       # Custom middleware
│   │   ├── utils/            # Utility functions
│   │   ├── config.py         # Configuration
│   │   ├── database.py       # Database setup
│   │   └── main.py           # FastAPI app
│   ├── migrations/           # Database migrations
│   ├── tests/                # Unit tests
│   ├── requirements.txt      # Python dependencies
│   ├── .env.example          # Environment variables example
│   └── Dockerfile            # Docker configuration
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── hooks/            # Custom hooks
│   │   ├── context/          # Zustand stores
│   │   ├── styles/           # CSS styles
│   │   ├── utils/            # Utility functions
│   │   ├── App.jsx           # Main app component
│   │   └── main.jsx          # Entry point
│   ├── public/               # Static files
│   ├── package.json          # Dependencies
│   ├── vite.config.js        # Vite config
│   └── index.html            # HTML template
├── docs/                     # Documentation
├── .github/
│   └── workflows/            # GitHub Actions CI/CD
├── README.md                 # Project README
└── docker-compose.yml        # Docker Compose config
```

## Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL 12+
- Git

### Backend Setup

1. **Clone Repository**
   ```bash
   git clone https://github.com/codementor-ai/codementor-ai.git
   cd codementor-ai
   ```

2. **Create Python Virtual Environment**
   ```bash
   cd backend
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Setup Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Database Setup**
   ```bash
   # Create database
   createdb codementor_ai
   
   # Run migrations (if using Alembic)
   alembic upgrade head
   ```

6. **Run Backend Server**
   ```bash
   python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

Backend will be available at: `http://localhost:8000`  
API Documentation: `http://localhost:8000/api/docs`

### Frontend Setup

1. **Navigate to Frontend**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Setup Environment Variables**
   ```bash
   cp .env.example .env.local
   # Edit with your API URL
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

Frontend will be available at: `http://localhost:3000`

## Database Schema

### Core Tables

- **users** - User accounts and authentication
- **profiles** - Extended user information
- **learning_progress** - DSA topic progress
- **coding_sessions** - Code analysis history
- **interview_sessions** - Interview simulation records
- **roadmaps** - Personalized learning paths
- **achievements** - User badges and achievements
- **leaderboard** - Global rankings
- **projects** - Project recommendations
- **resume_reports** - Resume analysis results
- **github_reports** - GitHub profile analysis
- **chat_history** - AI doubt solver conversations

## API Documentation

### Authentication Endpoints

#### POST /api/v1/auth/register
Register new user
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "password123",
  "first_name": "John",
  "last_name": "Doe"
}
```

#### POST /api/v1/auth/login
Login user
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Code Analysis Endpoints

#### POST /api/v1/code-analysis/analyze
Analyze code using AI
```json
{
  "code": "def hello():\n    print('Hello')",
  "language": "python"
}
```

#### GET /api/v1/code-analysis/sessions
Get user's coding sessions

#### GET /api/v1/code-analysis/average-score
Get average code analysis score

### Interview Endpoints

#### POST /api/v1/interviews/start
Start interview session
```json
{
  "interview_type": "dsa",
  "difficulty": "medium"
}
```

#### POST /api/v1/interviews/sessions/{id}/submit-answer
Submit interview answer
```json
{
  "answer": "Your answer here"
}
```

## Deployment Guide

### Backend Deployment (Railway)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Deploy to Railway"
   git push origin main
   ```

2. **Connect Railway**
   - Go to railway.app
   - Connect GitHub repository
   - Configure environment variables
   - Deploy

3. **Database Setup**
   - Create PostgreSQL plugin in Railway
   - Configure DATABASE_URL

### Frontend Deployment (Vercel)

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect Vercel**
   - Go to vercel.com
   - Import GitHub repository
   - Configure environment variables
   - Deploy

3. **Environment Variables**
   ```
   REACT_APP_API_URL=https://api.codementor-ai.com
   ```

## Environment Variables

### Backend (.env)
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/codementor_ai

# API Keys
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key

# JWT
SECRET_KEY=your-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Environment
ENVIRONMENT=development
LOG_LEVEL=INFO
```

### Frontend (.env.local)
```env
REACT_APP_API_URL=http://localhost:8000/api/v1
```

## Key Features Implementation

### 1. AI Code Analysis
- Integrates with Gemini/OpenAI APIs
- Analyzes syntax, logic, complexity, security
- Provides bug detection and optimization suggestions
- Generates refactored code

### 2. Interview Simulator
- Generates dynamic questions based on difficulty
- Evaluates answers using AI
- Scores on communication, accuracy, technical depth
- Provides detailed feedback

### 3. DSA Learning Hub
- 13+ topic categories
- Theory, examples, practice questions
- AI-generated hints
- Progress tracking

### 4. Personalized Roadmap
- Customized based on career goals
- Monthly and weekly goals
- Resource recommendations
- Project suggestions

### 5. Resume & GitHub Analysis
- ATS compatibility scoring
- Missing keywords identification
- GitHub profile quality assessment
- Improvement suggestions

## Development Workflow

### Code Standards
- Follow PEP 8 for Python
- Use ESLint for JavaScript
- Write unit tests for critical functions
- Use type hints in Python

### Commit Messages
```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Code formatting
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

### Branch Strategy
- `main` - Production branch
- `develop` - Development branch
- `feature/*` - Feature branches
- `hotfix/*` - Hotfix branches

## Testing

### Backend Tests
```bash
cd backend
pytest tests/ -v
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Security Considerations

✅ JWT Authentication  
✅ Password Hashing with bcrypt  
✅ SQL Injection Protection (SQLAlchemy)  
✅ CORS Configuration  
✅ Rate Limiting  
✅ Input Validation  
✅ HTTPS in Production  
✅ Environment Variables for Secrets  

## Performance Optimization

- Database indexing on frequently queried fields
- API response caching
- Frontend code splitting
- Image optimization
- CDN for static assets

## Monitoring & Logging

- Structured logging in Python
- Error tracking with Sentry
- Performance monitoring
- Database query analysis

## Future Enhancements

🚀 Real-time collaboration features  
🚀 Video tutorial integration  
🚀 Mobile application  
🚀 Advanced analytics dashboard  
🚀 Peer review system  
🚀 Certification programs  
🚀 Corporate training modules  
🚀 Live mentorship sessions  

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests
5. Submit a pull request

## License

MIT License - See LICENSE file for details

## Support

- Email: support@codementor-ai.com
- Twitter: @CodeMentorAI
- Discord: [Join Community](https://discord.gg/codementor-ai)

---

**Built with ❤️ by the CodeMentor AI Team**
