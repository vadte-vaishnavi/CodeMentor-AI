# API Reference

## Base URL

**Production**: `https://api.codementor-ai.com/api/v1`  
**Development**: `http://localhost:8000/api/v1`

## Authentication

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer <access_token>
```

## Error Responses

All error responses follow this format:

```json
{
  "detail": "Error message",
  "status_code": 400
}
```

## Authentication Endpoints

### Register User

`POST /auth/register`

Request:
```json
{
  "email": "user@example.com",
  "username": "username123",
  "password": "securepassword123",
  "first_name": "John",
  "last_name": "Doe"
}
```

Response:
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username123",
  "first_name": "John",
  "last_name": "Doe",
  "is_active": true,
  "is_verified": false,
  "role": "student",
  "created_at": "2024-01-15T10:30:00Z"
}
```

### Login

`POST /auth/login`

Request:
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

Response:
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer",
  "expires_in": 3600
}
```

### Get Current User

`GET /auth/me`

Response:
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username123",
  "first_name": "John",
  "last_name": "Doe",
  "is_active": true,
  "is_verified": true,
  "role": "student",
  "created_at": "2024-01-15T10:30:00Z"
}
```

## User Endpoints

### Get User Profile

`GET /users/{user_id}/profile`

Response:
```json
{
  "id": 1,
  "user_id": 1,
  "skill_level": "intermediate",
  "coding_score": 75.5,
  "interview_score": 68.0,
  "current_streak": 5,
  "total_problems_solved": 42,
  "career_goal": "Full Stack Developer",
  "linkedin_url": "https://linkedin.com/in/johndoe"
}
```

### Update User Profile

`PUT /users/{user_id}/profile`

Request:
```json
{
  "skill_level": "advanced",
  "career_goal": "Senior Developer",
  "year_of_study": "3rd year",
  "interests": "AI/ML, Web Development"
}
```

### Get User Statistics

`GET /users/{user_id}/stats`

Response:
```json
{
  "user_id": 1,
  "username": "username123",
  "email": "user@example.com",
  "skill_level": "intermediate",
  "coding_score": 75.5,
  "interview_score": 68.0,
  "dsa_score": 72.0,
  "current_streak": 5,
  "longest_streak": 15,
  "total_problems_solved": 42,
  "total_interviews_attempted": 3
}
```

## Code Analysis Endpoints

### Analyze Code

`POST /code-analysis/analyze`

Request:
```json
{
  "code": "def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n-1)",
  "language": "python"
}
```

Response:
```json
{
  "id": 1,
  "overall_score": 72,
  "complexity_rating": "O(n)",
  "syntax_analysis": "Syntax is correct",
  "logic_analysis": "Recursive factorial implementation",
  "complexity_analysis": "Time: O(n), Space: O(n) due to recursion",
  "bugs_detected": "None",
  "security_issues": "None",
  "refactored_code": "def factorial(n):\n    result = 1\n    for i in range(2, n+1):\n        result *= i\n    return result",
  "optimization_suggestions": "Consider iterative approach to save stack space",
  "learning_recommendations": "Learn about memoization for recursive functions",
  "created_at": "2024-01-15T10:30:00Z"
}
```

### Get User's Code Sessions

`GET /code-analysis/sessions?skip=0&limit=10`

Response:
```json
[
  {
    "id": 1,
    "overall_score": 72,
    "complexity_rating": "O(n)",
    "bugs_detected": "None",
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

### Get Average Code Score

`GET /code-analysis/average-score`

Response:
```json
{
  "average_score": 75.3
}
```

## Interview Endpoints

### Start Interview

`POST /interviews/start`

Request:
```json
{
  "interview_type": "dsa",
  "difficulty": "medium"
}
```

Response:
```json
{
  "session_id": 1,
  "interview_type": "dsa",
  "difficulty": "medium",
  "question": "Given an array of integers, find the two numbers that add up to a specific target."
}
```

### Submit Answer

`POST /interviews/sessions/{session_id}/submit-answer`

Request:
```json
{
  "answer": "We can use a hash map to store complements..."
}
```

Response:
```json
{
  "communication_score": 85,
  "accuracy_score": 90,
  "technical_depth_score": 78,
  "problem_solving_score": 82,
  "overall_score": 83.75,
  "feedback": "Great explanation of the approach...",
  "strengths": "Good problem-solving approach",
  "areas_for_improvement": "Could optimize space complexity"
}
```

### Complete Interview

`POST /interviews/sessions/{session_id}/complete`

Response:
```json
{
  "session_id": 1,
  "overall_score": 83.75,
  "communication_score": 85,
  "accuracy_score": 90,
  "technical_depth_score": 78,
  "problem_solving_score": 82
}
```

### Get User's Interviews

`GET /interviews/sessions?skip=0&limit=10`

Response:
```json
[
  {
    "id": 1,
    "interview_type": "dsa",
    "overall_score": 83.75,
    "status": "completed",
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

API endpoints are rate limited to:
- 100 requests per minute for authenticated users
- 10 requests per minute for unauthenticated users

Headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1234567890
```
