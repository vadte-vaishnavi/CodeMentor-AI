# Installation & Setup Guide

## System Requirements

- **OS**: Windows, macOS, or Linux
- **Python**: 3.10 or higher
- **Node.js**: 18 or higher
- **PostgreSQL**: 12 or higher
- **Git**: For version control
- **RAM**: Minimum 4GB
- **Disk Space**: Minimum 2GB

## Prerequisites Installation

### Windows

1. **Python**
   - Download from: https://www.python.org/downloads/
   - Check "Add Python to PATH" during installation
   - Verify: `python --version`

2. **Node.js**
   - Download from: https://nodejs.org/
   - Choose LTS version
   - Verify: `node --version` and `npm --version`

3. **PostgreSQL**
   - Download from: https://www.postgresql.org/download/windows/
   - Choose version 12 or higher
   - Remember the password set during installation

4. **Git**
   - Download from: https://git-scm.com/download/win
   - Use default settings

### macOS

```bash
# Install Homebrew first if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Python
brew install python@3.11

# Install Node.js
brew install node

# Install PostgreSQL
brew install postgresql

# Install Git
brew install git
```

### Linux (Ubuntu/Debian)

```bash
# Update package manager
sudo apt update && sudo apt upgrade -y

# Install Python
sudo apt install python3.11 python3.11-venv python3-pip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Install Git
sudo apt install git
```

## Full Installation

### 1. Clone Repository

```bash
git clone https://github.com/codementor-ai/codementor-ai.git
cd codementor-ai
```

### 2. Backend Setup

#### 2.1 Create Virtual Environment

**Windows:**
```cmd
cd backend
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux:**
```bash
cd backend
python3.11 -m venv venv
source venv/bin/activate
```

#### 2.2 Install Python Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

#### 2.3 Configure Environment Variables

```bash
# Copy example file
cp .env.example .env

# Edit .env with your settings
# nano .env  (on macOS/Linux)
# or use your favorite text editor on Windows
```

#### 2.4 Database Setup

**Create Database:**

**Windows (using psql):**
```cmd
psql -U postgres
CREATE DATABASE codementor_ai;
\q
```

**macOS/Linux:**
```bash
createdb -U postgres codementor_ai
```

#### 2.5 Run Migrations (if using Alembic)

```bash
alembic upgrade head
```

#### 2.6 Start Backend Server

```bash
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Expected output:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

Backend API: http://localhost:8000
API Documentation: http://localhost:8000/api/docs

### 3. Frontend Setup

#### 3.1 Install Dependencies

```bash
cd ../frontend
npm install
```

#### 3.2 Configure Environment Variables

```bash
# Create .env.local
cat > .env.local << EOF
REACT_APP_API_URL=http://localhost:8000/api/v1
EOF
```

#### 3.3 Start Development Server

```bash
npm run dev
```

Expected output:
```
  VITE v4.0.0  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

Frontend: http://localhost:3000

## Docker Setup (Alternative)

### Prerequisites

- Docker Desktop installed from: https://www.docker.com/products/docker-desktop

### Setup with Docker Compose

```bash
# In project root directory
cd codementor-ai

# Create .env file with API keys
cat > .env << EOF
GEMINI_API_KEY=your_gemini_key
OPENAI_API_KEY=your_openai_key
EOF

# Build and start containers
docker-compose up -d

# Wait for containers to start
docker-compose ps

# Initialize database
docker-compose exec backend python -m app.database init_db
```

Access:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/api/docs

Stop containers:
```bash
docker-compose down
```

## Configuration

### Backend (.env)

```env
# Database
DATABASE_URL=postgresql://codementor:codementor_password@localhost:5432/codementor_ai

# AI APIs (get from respective services)
GEMINI_API_KEY=paste_your_gemini_key_here
OPENAI_API_KEY=paste_your_openai_key_here

# JWT Configuration
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# OAuth (optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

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

## Verify Installation

### Backend Verification

```bash
# Should return health status
curl http://localhost:8000/health

# Should show API documentation
open http://localhost:8000/api/docs
```

### Frontend Verification

```bash
# Check if build works
cd frontend
npm run build

# Should create build directory without errors
```

## Common Issues & Solutions

### Issue: PostgreSQL Connection Error

**Solution:**
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql  # Linux
brew services list              # macOS

# Verify credentials in .env
psql -U codementor -d codementor_ai -h localhost
```

### Issue: Port Already in Use

**Solution:**
```bash
# Find process using port 8000
netstat -ano | findstr :8000  # Windows
lsof -i :8000                 # macOS/Linux

# Kill the process
taskkill /PID <PID> /F  # Windows
kill -9 <PID>           # macOS/Linux
```

### Issue: Module Not Found

**Solution:**
```bash
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
npm install --legacy-peer-deps
```

### Issue: CORS Error

**Solution:**
- Check FRONTEND_URL in backend .env
- Check API_URL in frontend .env.local
- Restart both servers

## Next Steps

1. **Create Account**
   - Go to http://localhost:3000/register
   - Fill in details and create account

2. **Add API Keys**
   - Get Gemini API key from: https://makersuite.google.com/app/apikey
   - Get OpenAI API key from: https://platform.openai.com/api-keys
   - Add to backend .env

3. **Explore Features**
   - Dashboard: http://localhost:3000/dashboard
   - Code Analysis: http://localhost:3000/code-analysis
   - Interviews: http://localhost:3000/interview

4. **Read Documentation**
   - API Reference: [docs/API_REFERENCE.md](../docs/API_REFERENCE.md)
   - Database Schema: [docs/DATABASE_SCHEMA.md](../docs/DATABASE_SCHEMA.md)

## Troubleshooting

For detailed troubleshooting, check:
- Backend logs: Terminal running `uvicorn`
- Frontend logs: Browser console (F12)
- Database logs: PostgreSQL logs directory

## Support

- Issues: GitHub Issues
- Discussions: GitHub Discussions
- Email: support@codementor-ai.com

Happy Coding! 🚀
