"""AI Service Utilities"""
import json
import logging
from typing import Optional
from app.config import settings

logger = logging.getLogger(__name__)


class GeminiAIService:
    """Gemini AI Service for code analysis and interviews"""
    
    @staticmethod
    def analyze_code(code: str, language: str) -> dict:
        """Analyze code using Gemini AI"""
        try:
            import google.generativeai as genai
            genai.configure(api_key=settings.gemini_api_key)
            
            model = genai.GenerativeModel('gemini-pro')
            
            prompt = f"""Analyze the following {language} code thoroughly:

```{language}
{code}
```

Provide analysis in JSON format with the following structure:
{{
    "overall_score": <0-100>,
    "complexity_rating": "<O(1), O(log n), O(n), O(n log n), O(n²), O(2^n), etc>",
    "syntax_analysis": "<any syntax issues>",
    "logic_analysis": "<logic evaluation>",
    "complexity_analysis": "<time and space complexity analysis>",
    "best_practices": "<best practices violations>",
    "bugs_detected": "<potential bugs>",
    "security_issues": "<security vulnerabilities>",
    "optimization_suggestions": "<suggestions for optimization>",
    "refactored_code": "<improved version of the code>",
    "learning_recommendations": "<what the developer should learn>"
}}

Make sure all fields are strings except overall_score which should be a number."""
            
            response = model.generate_content(prompt)
            
            # Extract JSON from response
            try:
                result = json.loads(response.text)
            except json.JSONDecodeError:
                # Try to extract JSON from response text
                import re
                json_match = re.search(r'\{.*\}', response.text, re.DOTALL)
                if json_match:
                    result = json.loads(json_match.group())
                else:
                    result = {
                        "overall_score": 50,
                        "complexity_rating": "Unknown",
                        "syntax_analysis": response.text,
                        "logic_analysis": "Analysis pending",
                        "complexity_analysis": "Analysis pending",
                        "best_practices": "Analysis pending",
                        "bugs_detected": "None detected",
                        "security_issues": "None detected",
                        "optimization_suggestions": "None",
                        "refactored_code": code,
                        "learning_recommendations": "Continue learning"
                    }
            
            return result
            
        except Exception as e:
            logger.error(f"Gemini API error: {e}")
            return {
                "overall_score": 0,
                "complexity_rating": "Error",
                "syntax_analysis": str(e),
                "logic_analysis": "Error",
                "complexity_analysis": "Error",
                "best_practices": "Error",
                "bugs_detected": "Error",
                "security_issues": "Error",
                "optimization_suggestions": "Error",
                "refactored_code": code,
                "learning_recommendations": "Error analyzing code"
            }
    
    @staticmethod
    def generate_interview_question(interview_type: str, difficulty: str) -> str:
        """Generate interview question using Gemini AI"""
        try:
            import google.generativeai as genai
            genai.configure(api_key=settings.gemini_api_key)
            
            model = genai.GenerativeModel('gemini-pro')
            
            prompts = {
                "dsa": f"Generate a {difficulty} Data Structures and Algorithms interview question.",
                "frontend": f"Generate a {difficulty} Frontend development interview question.",
                "backend": f"Generate a {difficulty} Backend development interview question.",
                "java": f"Generate a {difficulty} Java programming interview question.",
                "python": f"Generate a {difficulty} Python programming interview question.",
                "system_design": f"Generate a {difficulty} System Design interview question.",
            }
            
            prompt = prompts.get(interview_type, f"Generate a {difficulty} programming interview question.")
            
            response = model.generate_content(prompt)
            return response.text
            
        except Exception as e:
            logger.error(f"Gemini interview generation error: {e}")
            return f"Error generating question: {str(e)}"
    
    @staticmethod
    def evaluate_interview_answer(question: str, answer: str, interview_type: str) -> dict:
        """Evaluate interview answer using Gemini AI"""
        try:
            import google.generativeai as genai
            genai.configure(api_key=settings.gemini_api_key)
            
            model = genai.GenerativeModel('gemini-pro')
            
            prompt = f"""As an experienced technical interviewer, evaluate this {interview_type} interview answer:

Question: {question}

Answer: {answer}

Provide evaluation in JSON format:
{{
    "communication_score": <0-100>,
    "accuracy_score": <0-100>,
    "technical_depth_score": <0-100>,
    "problem_solving_score": <0-100>,
    "overall_score": <0-100>,
    "feedback": "<constructive feedback>",
    "strengths": "<list of strengths>",
    "areas_for_improvement": "<areas to improve>"
}}"""
            
            response = model.generate_content(prompt)
            
            try:
                result = json.loads(response.text)
            except json.JSONDecodeError:
                import re
                json_match = re.search(r'\{.*\}', response.text, re.DOTALL)
                if json_match:
                    result = json.loads(json_match.group())
                else:
                    result = {
                        "communication_score": 50,
                        "accuracy_score": 50,
                        "technical_depth_score": 50,
                        "problem_solving_score": 50,
                        "overall_score": 50,
                        "feedback": response.text,
                        "strengths": "Good attempt",
                        "areas_for_improvement": "Continue practicing"
                    }
            
            return result
            
        except Exception as e:
            logger.error(f"Gemini evaluation error: {e}")
            return {
                "communication_score": 0,
                "accuracy_score": 0,
                "technical_depth_score": 0,
                "problem_solving_score": 0,
                "overall_score": 0,
                "feedback": str(e),
                "strengths": "Error",
                "areas_for_improvement": "Error"
            }


class OpenAIService:
    """OpenAI Service for code analysis and interviews"""
    
    @staticmethod
    def analyze_code(code: str, language: str) -> dict:
        """Analyze code using OpenAI"""
        try:
            from openai import OpenAI
            client = OpenAI(api_key=settings.openai_api_key)
            
            prompt = f"""Analyze the following {language} code thoroughly:

```{language}
{code}
```

Provide analysis in JSON format with the following structure:
{{
    "overall_score": <0-100>,
    "complexity_rating": "<O(1), O(log n), O(n), O(n log n), O(n²), O(2^n), etc>",
    "syntax_analysis": "<any syntax issues>",
    "logic_analysis": "<logic evaluation>",
    "complexity_analysis": "<time and space complexity analysis>",
    "best_practices": "<best practices violations>",
    "bugs_detected": "<potential bugs>",
    "security_issues": "<security vulnerabilities>",
    "optimization_suggestions": "<suggestions for optimization>",
    "refactored_code": "<improved version of the code>",
    "learning_recommendations": "<what the developer should learn>"
}}"""
            
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are an expert code reviewer."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7
            )
            
            try:
                result = json.loads(response.choices[0].message.content)
            except json.JSONDecodeError:
                import re
                json_match = re.search(r'\{.*\}', response.choices[0].message.content, re.DOTALL)
                if json_match:
                    result = json.loads(json_match.group())
                else:
                    result = {
                        "overall_score": 50,
                        "complexity_rating": "Unknown",
                        "syntax_analysis": response.choices[0].message.content,
                        "logic_analysis": "Analysis pending",
                        "complexity_analysis": "Analysis pending",
                        "best_practices": "Analysis pending",
                        "bugs_detected": "None detected",
                        "security_issues": "None detected",
                        "optimization_suggestions": "None",
                        "refactored_code": code,
                        "learning_recommendations": "Continue learning"
                    }
            
            return result
            
        except Exception as e:
            logger.error(f"OpenAI API error: {e}")
            return {
                "overall_score": 0,
                "complexity_rating": "Error",
                "syntax_analysis": str(e),
                "logic_analysis": "Error",
                "complexity_analysis": "Error",
                "best_practices": "Error",
                "bugs_detected": "Error",
                "security_issues": "Error",
                "optimization_suggestions": "Error",
                "refactored_code": code,
                "learning_recommendations": "Error analyzing code"
            }
