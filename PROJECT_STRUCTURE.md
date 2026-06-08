# Project Structure Summary

```
CodeMentor AI/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                    # FastAPI application entry point
│   │   ├── config.py                  # Configuration settings
│   │   ├── database.py                # Database initialization
│   │   │
│   │   ├── api/                       # API endpoint routers
│   │   │   ├── __init__.py
│   │   │   ├── auth.py               # Authentication endpoints
│   │   │   ├── users.py              # User management endpoints
│   │   │   ├── code_analysis.py      # Code analysis endpoints
│   │   │   └── interviews.py         # Interview endpoints
│   │   │
│   │   ├── models/                    # SQLAlchemy ORM models
│   │   │   ├── __init__.py
│   │   │   ├── base.py               # Base model class
│   │   │   ├── user.py               # User model
│   │   │   ├── profile.py            # Profile model
│   │   │   ├── learning_progress.py  # Learning progress model
│   │   │   ├── coding_session.py     # Coding session model
│   │   │   ├── interview_session.py  # Interview session model
│   │   │   ├── roadmap.py            # Roadmap model
│   │   │   ├── achievement.py        # Achievement model
│   │   │   ├── leaderboard.py        # Leaderboard model
│   │   │   ├── project.py            # Project model
│   │   │   ├── resume_report.py      # Resume report model
│   │   │   ├── github_report.py      # GitHub report model
│   │   │   └── chat_history.py       # Chat history model
│   │   │
│   │   ├── schemas/                   # Pydantic request/response models
│   │   │   └── __init__.py            # All schema definitions
│   │   │
│   │   ├── services/                  # Business logic layer
│   │   │   ├── __init__.py
│   │   │   ├── auth.py               # Authentication service
│   │   │   ├── user.py               # User service
│   │   │   ├── code_analysis.py      # Code analysis service
│   │   │   └── interview.py          # Interview service
│   │   │
│   │   ├── repositories/              # Data access layer
│   │   │   ├── __init__.py
│   │   │   ├── base.py               # Base repository
│   │   │   ├── user.py               # User repository
│   │   │   ├── learning_progress.py  # Learning progress repository
│   │   │   ├── coding_session.py     # Coding session repository
│   │   │   └── interview_session.py  # Interview session repository
│   │   │
│   │   ├── middleware/                # Custom middleware
│   │   │   ├── __init__.py
│   │   │   └── cors.py               # CORS configuration
│   │   │
│   │   └── utils/                     # Utility functions
│   │       ├── __init__.py
│   │       ├── auth.py               # JWT and password utilities
│   │       └── ai_service.py         # AI integration utilities
│   │
│   ├── migrations/                    # Database migrations (Alembic)
│   │   └── versions/
│   │
│   ├── tests/                         # Unit tests
│   │   ├── __init__.py
│   │   ├── test_auth.py
│   │   ├── test_users.py
│   │   └── test_code_analysis.py
│   │
│   ├── requirements.txt               # Python dependencies
│   ├── .env.example                   # Environment variables template
│   ├── Dockerfile                     # Docker configuration
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/                # Reusable React components
│   │   │   └── Layout.jsx            # Main layout with navbar/sidebar
│   │   │
│   │   ├── pages/                     # Page components
│   │   │   ├── Auth.jsx              # Login/Register pages
│   │   │   ├── Dashboard.jsx         # User dashboard
│   │   │   └── CodeAnalysis.jsx      # Code analysis page
│   │   │
│   │   ├── services/                  # API communication
│   │   │   ├── api.js                # Axios configuration
│   │   │   └── index.js              # API service methods
│   │   │
│   │   ├── hooks/                     # Custom React hooks
│   │   │   └── useAuth.js            # Authentication hooks
│   │   │
│   │   ├── context/                   # State management
│   │   │   └── store.js              # Zustand stores
│   │   │
│   │   ├── styles/                    # CSS files
│   │   │   └── index.css             # Tailwind imports
│   │   │
│   │   ├── utils/                     # Utility functions
│   │   │   └── (future utilities)
│   │   │
│   │   ├── App.jsx                    # Main app component
│   │   └── main.jsx                   # React entry point
│   │
│   ├── public/                        # Static assets
│   │
│   ├── package.json                   # npm dependencies
│   ├── vite.config.js                 # Vite configuration
│   ├── tailwind.config.js             # Tailwind CSS configuration
│   ├── postcss.config.js              # PostCSS configuration
│   ├── .env.example                   # Environment variables template
│   ├── index.html                     # HTML template
│   ├── Dockerfile                     # Docker configuration
│   └── README.md
│
├── docs/
│   ├── DATABASE_SCHEMA.md            # Database ER diagram and schema
│   ├── API_REFERENCE.md              # Complete API documentation
│   └── INSTALLATION_GUIDE.md         # Setup instructions
│
├── .github/
│   └── workflows/
│       ├── backend.yml               # Backend CI/CD pipeline
│       └── frontend.yml              # Frontend CI/CD pipeline
│
├── .gitignore                         # Git ignore rules
├── docker-compose.yml                # Docker Compose configuration
├── README.md                          # Project README
└── DEVELOPMENT_ROADMAP.md            # Development plan
```

## Key Files Explained

### Backend Core
- **main.py**: FastAPI app initialization, route registration, middleware setup
- **config.py**: Environment-based configuration management
- **database.py**: SQLAlchemy engine, session factory, database initialization

### Database Models
- **user.py**: User authentication and profile metadata
- **profile.py**: Extended user information (skills, scores, settings)
- **coding_session.py**: Records of code analysis by AI
- **interview_session.py**: Interview simulation records
- **learning_progress.py**: DSA topic progress tracking
- **roadmap.py**: Personalized learning paths
- Other models: achievements, leaderboard, reports

### Frontend Core
- **App.jsx**: Main routing and app layout
- **Layout.jsx**: Navigation, sidebar, theme toggle
- **Auth.jsx**: Login and registration pages
- **Dashboard.jsx**: User home page with stats
- **CodeAnalysis.jsx**: Code analyzer interface

### API Layers
- **Routes (api/)**: Handle HTTP requests/responses
- **Services (services/)**: Business logic and AI integration
- **Repositories (repositories/)**: Database operations
- **Schemas**: Request/response validation with Pydantic

### Infrastructure
- **Dockerfile**: Container configuration
- **docker-compose.yml**: Multi-container orchestration
- **GitHub Actions**: Automated testing and deployment
- **CI/CD Workflows**: Automated tests on push/PR

## File Statistics

- **Total Python Files**: 40+
- **Total React Files**: 15+
- **Documentation Files**: 5+
- **Configuration Files**: 10+
- **Lines of Code**: 8000+ (backend), 3000+ (frontend)

## Important Conventions

### File Naming
- **Python**: snake_case (e.g., `user_repository.py`)
- **React**: PascalCase (e.g., `UserProfile.jsx`)
- **CSS**: kebab-case classes (e.g., `user-profile-card`)

### Code Organization
- One main class/component per file
- Related utilities in utils/ directories
- Tests mirror source structure

### Imports
- Absolute imports from project root
- Relative imports within same module
- Organized in groups: stdlib, third-party, local

## Next Steps to Complete Project

1. **Additional API Endpoints**
   - Learning progress endpoints
   - Roadmap generation
   - Resume analysis
   - GitHub analysis

2. **Additional Frontend Pages**
   - DSA learning hub
   - Interview simulator UI
   - Leaderboard
   - Resume analyzer
   - GitHub analyzer
   - Roadmap viewer

3. **Service Implementations**
   - Learning progress service
   - Roadmap generator service
   - Resume analyzer service
   - GitHub analyzer service

4. **Testing**
   - Unit tests for services
   - Integration tests for API
   - E2E tests for workflows

5. **Deployment**
   - Configure Railway for backend
   - Configure Vercel for frontend
   - Set up production database
   - Configure monitoring

For detailed development instructions, see [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md)
