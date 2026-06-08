# Architecture Overview

## System Design

```
┌─────────────────────────────────────────────────────────────────┐
│                       Frontend (React)                          │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Pages: Dashboard, CodeAnalysis, Interview, DSA, etc   │  │
│  ├─────────────────────────────────────────────────────────┤  │
│  │  Components: Layout, Cards, Forms, Charts, etc         │  │
│  ├─────────────────────────────────────────────────────────┤  │
│  │  State Management: Zustand (auth, ui stores)           │  │
│  ├─────────────────────────────────────────────────────────┤  │
│  │  Services: API calls, data formatting                  │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↑↓
                         HTTP/REST API
                         (Axios + JWT)
                              ↑↓
┌─────────────────────────────────────────────────────────────────┐
│                    Backend (FastAPI)                            │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  API Routes: /auth, /users, /code-analysis, /interviews │  │
│  ├─────────────────────────────────────────────────────────┤  │
│  │  Middleware: CORS, Authentication, Error Handling      │  │
│  ├─────────────────────────────────────────────────────────┤  │
│  │  Services: Business Logic, AI Integration              │  │
│  ├─────────────────────────────────────────────────────────┤  │
│  │  Repositories: Data Access Layer                        │  │
│  ├─────────────────────────────────────────────────────────┤  │
│  │  Models: SQLAlchemy ORM (12+ models)                    │  │
│  ├─────────────────────────────────────────────────────────┤  │
│  │  Utilities: Auth (JWT, hashing), AI Services           │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↑↓
┌─────────────────────────────────────────────────────────────────┐
│                    Data Layer (PostgreSQL)                      │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Tables:                                                │  │
│  │  - users, profiles                                      │  │
│  │  - learning_progress, coding_sessions                  │  │
│  │  - interview_sessions, roadmaps                         │  │
│  │  - achievements, leaderboard                            │  │
│  │  - chat_history, resume_reports                         │  │
│  │  - github_reports, projects                             │  │
│  │                                                         │  │
│  │  Features: Indexes, Constraints, Relationships         │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↑↓
┌─────────────────────────────────────────────────────────────────┐
│                   External AI Services                          │
│  ┌──────────────────┐  ┌──────────────────┐                   │
│  │  Google Gemini   │  │  OpenAI (GPT-3.5)|                   │
│  │  - Code Analysis │  │  - Alternative   │                   │
│  │  - Interviews    │  │  - Backup        │                   │
│  └──────────────────┘  └──────────────────┘                   │
└─────────────────────────────────────────────────────────────────┘
```

## Layer Architecture

### 1. Presentation Layer (Frontend)
- React components with Tailwind CSS
- State management with Zustand
- API communication with Axios
- User interactions and forms

### 2. API Layer (FastAPI)
- RESTful endpoints
- Request validation with Pydantic
- Authentication with JWT
- Error handling and logging

### 3. Business Logic Layer (Services)
- Authentication logic
- Code analysis orchestration
- Interview flow management
- User profile management
- Score calculations

### 4. Data Access Layer (Repositories)
- CRUD operations
- Query optimization
- Relationship management
- Transaction handling

### 5. Database Layer (PostgreSQL)
- Normalized schema
- Foreign key relationships
- Indexes for performance
- Constraints for data integrity

### 6. External Services
- Google Gemini AI for analysis
- OpenAI as backup
- OAuth providers (Google, GitHub)

## Data Flow Examples

### Authentication Flow
```
User Input (Email/Password)
    ↓
Login Form Component
    ↓
API Call (POST /auth/login)
    ↓
AuthService.login()
    ↓
UserRepository.get_by_email()
    ↓
Database Query
    ↓
Password Verification
    ↓
JWT Token Generation
    ↓
Response with Tokens
    ↓
Zustand Store Update
    ↓
Redux to Dashboard
```

### Code Analysis Flow
```
User Submits Code
    ↓
CodeAnalysisPage Component
    ↓
API Call (POST /code-analysis/analyze)
    ↓
CodeAnalysisService.analyze_code()
    ↓
GeminiAIService.analyze_code()
    ↓
Gemini API Call
    ↓
Parse Response
    ↓
Create CodingSession
    ↓
CodingSessionRepository.create()
    ↓
Save to Database
    ↓
Return Results
    ↓
Display in UI with Charts
```

## Technology Justification

### Frontend Choices
- **React**: Industry standard, large ecosystem, reusable components
- **Vite**: Fast build tool, better dev experience than Create React App
- **Tailwind CSS**: Utility-first approach, responsive design, quick development
- **Zustand**: Simple state management, less boilerplate than Redux
- **Axios**: Better error handling than fetch, widespread adoption

### Backend Choices
- **FastAPI**: Async support, automatic documentation, fast development
- **SQLAlchemy**: ORM flexibility, relationship mapping, migration support
- **PostgreSQL**: Reliable, scalable, ACID compliance, JSON support
- **Pydantic**: Strong validation, serialization, excellent error messages
- **JWT**: Stateless auth, scalable, industry standard

### AI Service Choices
- **Gemini**: Free tier available, competitive with GPT, good for analysis
- **OpenAI**: Fallback option, better for some use cases, reliable

## Security Architecture

```
User Request
    ↓
CORS Middleware (origin check)
    ↓
JWT Verification Middleware
    ↓
Route Handler
    ↓
Input Validation (Pydantic)
    ↓
Authorization Check
    ↓
Database Query (parameterized)
    ↓
Response (sanitized)
```

## Scalability Considerations

### Database Optimization
- Indexing on frequently queried fields
- Connection pooling (max 20 connections)
- Query pagination (limit 100 per request)
- Denormalization for heavy read operations

### API Optimization
- Response caching (Redis for future)
- Rate limiting per user
- Async endpoints for I/O operations
- Compression for large responses

### Frontend Optimization
- Code splitting by route
- Image lazy loading
- Service worker caching
- CSS-in-JS optimization

## Monitoring & Observability

### Logging
- Structured logging in Python
- Request/response logging
- Error tracking and reporting
- Performance metrics

### Monitoring
- Database query performance
- API response times
- Error rates and types
- User activity metrics

### Alerting
- High error rate alerts
- Database connection pool exhaustion
- API timeout alerts
- Infrastructure alerts

## Deployment Strategy

### Development
- Local environment with Docker Compose
- Hot reload for development
- Mock AI services if needed

### Staging
- Mirror of production environment
- Real AI services
- Load testing capability

### Production
- Containerized deployment
- Auto-scaling based on load
- Database backups and recovery
- CDN for static assets

## API Response Format

### Success Response
```json
{
  "status": "success",
  "data": { /* response data */ },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "status": "error",
  "error": "Error code",
  "message": "Human readable message",
  "details": { /* optional details */ }
}
```

## Future Improvements

1. **Real-time Features**
   - WebSocket for live coding collaboration
   - Real-time progress updates

2. **Caching**
   - Redis for frequently accessed data
   - Cache warming strategies

3. **Search**
   - Elasticsearch for DSA topics
   - Full-text search on chat history

4. **Analytics**
   - Kafka for event streaming
   - Data warehouse for analysis

5. **Machine Learning**
   - Personalized recommendations
   - Predictive analytics
   - User behavior analysis

See [ARCHITECTURE.md](./docs/ARCHITECTURE.md) for detailed diagrams and specifications.
