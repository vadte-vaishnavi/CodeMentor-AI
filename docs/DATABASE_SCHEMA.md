# Database Schema Design

## Entity Relationship Diagram

```
Users (1) ─── (1) Profiles
  │
  ├─── (1) ─ (M) LearningProgress
  ├─── (1) ─ (M) CodingSessions
  ├─── (1) ─ (M) InterviewSessions
  ├─── (1) ─ (M) Roadmaps
  ├─── (1) ─ (M) Achievements
  ├─── (1) ─ (1) Leaderboard
  ├─── (1) ─ (M) ChatHistory
  ├─── (1) ─ (M) ResumeReports
  └─── (1) ─ (M) GitHubReports
```

## Tables

### users
User account and authentication information

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE,
  is_verified BOOLEAN DEFAULT FALSE,
  role VARCHAR(50) DEFAULT 'student',
  google_id VARCHAR(255) UNIQUE,
  github_id VARCHAR(255) UNIQUE,
  profile_picture VARCHAR(500),
  bio TEXT,
  phone VARCHAR(20),
  email_verification_token VARCHAR(255),
  email_verified_at TIMESTAMP,
  password_reset_token VARCHAR(255),
  password_reset_expires TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_email (email),
  INDEX idx_username (username),
  INDEX idx_created_at (created_at)
);
```

### profiles
Extended user profile information

```sql
CREATE TABLE profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  skill_level VARCHAR(50) DEFAULT 'beginner',
  coding_score FLOAT DEFAULT 0.0,
  interview_score FLOAT DEFAULT 0.0,
  dsa_score FLOAT DEFAULT 0.0,
  
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  total_problems_solved INTEGER DEFAULT 0,
  total_interviews_attempted INTEGER DEFAULT 0,
  
  year_of_study VARCHAR(50),
  career_goal VARCHAR(255),
  target_companies VARCHAR(500),
  interests VARCHAR(500),
  
  country VARCHAR(100),
  city VARCHAR(100),
  state VARCHAR(100),
  
  linkedin_url VARCHAR(500),
  github_username VARCHAR(100),
  github_connected BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_skill_level (skill_level)
);
```

### learning_progress
Track user progress on DSA topics

```sql
CREATE TABLE learning_progress (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic VARCHAR(100) NOT NULL,
  difficulty VARCHAR(50) DEFAULT 'beginner',
  
  problems_attempted INTEGER DEFAULT 0,
  problems_solved INTEGER DEFAULT 0,
  accuracy_percentage FLOAT DEFAULT 0.0,
  average_time FLOAT DEFAULT 0.0,
  
  is_completed BOOLEAN DEFAULT FALSE,
  theory_completed BOOLEAN DEFAULT FALSE,
  practice_completed BOOLEAN DEFAULT FALSE,
  
  score FLOAT DEFAULT 0.0,
  last_attempted_date VARCHAR(100),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE(user_id, topic),
  INDEX idx_user_topic (user_id, topic),
  INDEX idx_difficulty (difficulty)
);
```

### coding_sessions
AI code analysis sessions

```sql
CREATE TABLE coding_sessions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  code TEXT NOT NULL,
  language VARCHAR(50) NOT NULL,
  
  overall_score FLOAT DEFAULT 0.0,
  complexity_rating VARCHAR(50),
  
  syntax_analysis TEXT,
  logic_analysis TEXT,
  complexity_analysis TEXT,
  best_practices TEXT,
  bugs_detected TEXT,
  security_issues TEXT,
  
  refactored_code TEXT,
  optimization_suggestions TEXT,
  learning_recommendations TEXT,
  
  ai_model VARCHAR(50) DEFAULT 'gemini',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user_date (user_id, created_at),
  INDEX idx_language (language)
);
```

### interview_sessions
AI interview simulation records

```sql
CREATE TABLE interview_sessions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  interview_type VARCHAR(50) NOT NULL,
  difficulty VARCHAR(50) DEFAULT 'medium',
  
  questions TEXT NOT NULL,
  answers TEXT NOT NULL,
  
  communication_score FLOAT DEFAULT 0.0,
  accuracy_score FLOAT DEFAULT 0.0,
  technical_depth_score FLOAT DEFAULT 0.0,
  problem_solving_score FLOAT DEFAULT 0.0,
  overall_score FLOAT DEFAULT 0.0,
  
  feedback TEXT,
  strengths TEXT,
  areas_for_improvement TEXT,
  
  status VARCHAR(50) DEFAULT 'completed',
  duration_minutes INTEGER DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user_date (user_id, created_at),
  INDEX idx_interview_type (interview_type)
);
```

### roadmaps
Personalized learning roadmaps

```sql
CREATE TABLE roadmaps (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  title VARCHAR(255) NOT NULL,
  description TEXT,
  
  monthly_goals TEXT NOT NULL,
  weekly_goals TEXT NOT NULL,
  recommended_resources TEXT,
  recommended_projects TEXT,
  
  progress_percentage INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'active',
  
  duration_months INTEGER DEFAULT 12,
  start_date VARCHAR(100),
  expected_end_date VARCHAR(100),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user_status (user_id, status)
);
```

### leaderboard
Global rankings

```sql
CREATE TABLE leaderboard (
  id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  coding_score FLOAT DEFAULT 0.0,
  interview_score FLOAT DEFAULT 0.0,
  consistency_score FLOAT DEFAULT 0.0,
  learning_streak INTEGER DEFAULT 0,
  
  total_score FLOAT DEFAULT 0.0,
  
  global_rank INTEGER DEFAULT 0,
  previous_rank INTEGER DEFAULT 0,
  
  time_period VARCHAR(50) DEFAULT 'all_time',
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_rank (global_rank),
  INDEX idx_total_score (total_score DESC)
);
```

## Key Design Decisions

1. **Cascade Deletes** - User deletion cascades to all related records
2. **Indexing** - Frequent queries are indexed for performance
3. **Timestamps** - All records have created_at and updated_at
4. **Constraints** - Foreign keys ensure referential integrity
5. **Enums** - Stored as VARCHAR for flexibility across databases
