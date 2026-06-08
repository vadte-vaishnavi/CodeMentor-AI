# Contributing Guidelines

## Code of Conduct

We are committed to providing a welcoming and inclusive environment for all contributors. Please be respectful and professional.

## How to Contribute

### 1. Fork the Repository

```bash
git clone https://github.com/yourusername/codementor-ai.git
cd codementor-ai
git remote add upstream https://github.com/codementor-ai/codementor-ai.git
```

### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### 3. Make Changes

Follow the coding standards below and make your changes.

### 4. Test Your Changes

```bash
# Backend
cd backend
pytest tests/

# Frontend
cd frontend
npm test
```

### 5. Commit Your Changes

```bash
git add .
git commit -m "type: description"
```

### 6. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 7. Create Pull Request

Go to GitHub and create a PR with:
- Clear title
- Detailed description
- Related issues

## Coding Standards

### Python (Backend)

**Format:**
```python
"""Module docstring."""
import os
import sys
from typing import Optional, List

from fastapi import FastAPI
from sqlalchemy import Column, String

class MyClass:
    """Class docstring."""
    
    def my_method(self) -> str:
        """Method docstring."""
        pass
```

**Style:**
- Follow PEP 8
- Use type hints for all functions
- Max line length: 100 characters
- Use docstrings for classes and public methods
- Variable names: snake_case
- Class names: PascalCase

**Tools:**
```bash
# Format code
black app/

# Check style
flake8 app/

# Type checking
mypy app/
```

### JavaScript/React (Frontend)

**Format:**
```javascript
import React from 'react'
import { useAuth } from '../hooks/useAuth'

export const MyComponent = () => {
  const { user } = useAuth()
  
  return (
    <div>
      <h1>Hello {user?.name}</h1>
    </div>
  )
}

export default MyComponent
```

**Style:**
- Use functional components with hooks
- Props should be destructured
- Use meaningful variable names
- Export named components
- Arrow functions for callbacks
- Const for variables (no var)

**Conventions:**
- Component names: PascalCase
- File names: PascalCase for components, camelCase for utilities
- CSS classes: kebab-case
- Props: camelCase

### CSS/Tailwind

```jsx
<div className="flex items-center gap-4 p-4 bg-white dark:bg-dark-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
  <h1 className="text-lg font-semibold text-gray-900 dark:text-white">Title</h1>
</div>
```

## Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting)
- `refactor`: Code refactoring
- `perf`: Performance improvement
- `test`: Adding tests
- `chore`: Maintenance tasks
- `ci`: CI/CD changes

### Example
```
feat(auth): add JWT refresh token functionality

- Implement refresh token endpoint
- Add token rotation logic
- Add tests for token refresh

Fixes #123
```

## PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update

## Changes Made
- Change 1
- Change 2

## Testing Done
- [ ] Unit tests passed
- [ ] Integration tests passed
- [ ] Manual testing

## Related Issues
Fixes #123

## Checklist
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] No new warnings generated
```

## Development Setup

### Environment Setup

```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Frontend
cd frontend
npm install
```

### Running Tests

```bash
# Backend unit tests
pytest tests/ -v

# Frontend tests
npm test

# Coverage reports
pytest tests/ --cov=app
```

### Code Quality Tools

```bash
# Python formatting
black app/
isort app/

# Python linting
flake8 app/
pylint app/

# Frontend linting
npm run lint
```

## Database Changes

1. Create new migration:
```bash
alembic revision --autogenerate -m "description"
```

2. Review the migration file
3. Apply migration:
```bash
alembic upgrade head
```

## Documentation

- Update README.md for significant changes
- Add docstrings to all functions
- Keep API documentation updated
- Document complex logic with comments

## Performance Considerations

- Optimize database queries (use indexes)
- Use pagination for large datasets
- Cache frequently accessed data
- Optimize frontend bundle size
- Use lazy loading for routes

## Security

- Never commit API keys or secrets
- Use environment variables for sensitive data
- Validate all user inputs
- Sanitize output
- Follow OWASP guidelines
- Keep dependencies updated

## Review Process

1. At least one maintainer review required
2. All checks must pass
3. Code must follow standards
4. Tests must have good coverage
5. Documentation must be updated

## Common Issues

### Issue: Tests failing locally but passing on CI

**Solution:**
- Ensure database is clean: `pytest -v --lf`
- Check environment variables
- Clear cache: `pytest --cache-clear`

### Issue: Linting errors

**Solution:**
```bash
# Auto-format
black app/
isort app/

# Fix ESLint
npm run lint -- --fix
```

### Issue: Git conflicts

**Solution:**
```bash
git fetch upstream
git rebase upstream/main
# Resolve conflicts
git rebase --continue
```

## Resources

- [Python Style Guide (PEP 8)](https://pep8.org/)
- [React Documentation](https://react.dev)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Git Workflow](https://git-scm.com/book/en/v2)

## Questions?

- Create an issue with label `question`
- Check existing issues and discussions
- Email: contributors@codementor-ai.com

Thank you for contributing! 🚀
