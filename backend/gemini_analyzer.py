import os
import json
import google.generativeai as genai

# Setup Gemini API key
api_key = os.getenv("GEMINI_API_KEY")
is_mock_mode = not api_key or api_key == "your_gemini_api_key_here"

if not is_mock_mode:
    genai.configure(api_key=api_key)

def analyze_resume_with_gemini(resume_text, job_description=""):
    """
    Sends the resume text and optional job description to Gemini and retrieves a structured JSON analysis.
    If the API key is not configured, it returns mock analysis data to allow local preview.
    """
    if is_mock_mode:
        print("WARNING: GEMINI_API_KEY is not configured or is default. Running in mock fallback mode.")
        return get_mock_analysis(resume_text, job_description)

    prompt = f"""
    You are an expert ATS (Applicant Tracking System) scanner and professional technical recruiter.
    Analyze the following resume text and compare it with the target job description (if provided).
    
    RESUME TEXT:
    {resume_text}
    
    TARGET JOB DESCRIPTION:
    {job_description if job_description else "General software engineer / technical position."}
    
    You must evaluate the resume and output a JSON object containing the analysis. The JSON must exactly match this structure:
    {{
      "candidate_name": "Candidate's full name",
      "email": "Candidate's email address (or empty string if not found)",
      "phone": "Candidate's phone number (or empty string if not found)",
      "ats_score": 85, // Integer score from 0 to 100 representing general ATS compatibility
      "jd_match_score": 75, // Integer score from 0 to 100 matching the target job description (default to 0 if no job description is provided)
      "job_title": "Most suitable Job Title based on resume",
      "missing_keywords": ["list", "of", "missing", "important", "keywords"], // Keywords from job description missing in resume. If no JD is provided, list general keywords for their target role that are missing.
      "skill_gap": {{
        "missing_skills": ["skill1", "skill2"], // Key technical or soft skills they lack for this role
        "retained_skills": ["skillA", "skillB"], // Key skills present in the resume
        "recommendations": ["recommendation1", "recommendation2"] // Actionable advice to bridge the skill gap
      }},
      "suggestions": {{
        "overall": "A paragraph summarizing general feedback, strengths, and areas of improvement.",
        "sections": {{
          "summary": ["bullet point suggestion 1", "bullet point suggestion 2"],
          "experience": ["bullet point suggestion 1", "bullet point suggestion 2"],
          "projects": ["bullet point suggestion 1", "bullet point suggestion 2"],
          "skills": ["bullet point suggestion 1", "bullet point suggestion 2"]
        }}
      }}
    }}
    
    Ensure that:
    1. The JSON keys are exactly as requested.
    2. The scores are integers.
    3. The suggestions are realistic, critical, constructive, and tailored to the job description if provided.
    4. Provide valid JSON format only. Do not wrap the output in markdown code blocks or add extra explanation.
    """

    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        
        # Configure model to return JSON
        generation_config = {
            "response_mime_type": "application/json"
        }
        
        response = model.generate_content(prompt, generation_config=generation_config)
        
        # Parse the JSON response
        result = json.loads(response.text.strip())
        return result
        
    except Exception as e:
        print(f"Error calling Gemini API: {str(e)}")
        # If API call fails (quota, network, etc.), fallback to mock data but note the error
        mock_data = get_mock_analysis(resume_text, job_description)
        mock_data["suggestions"]["overall"] = f"Note: The live API call failed ({str(e)}). This is a locally generated fallback report.\n\n" + mock_data["suggestions"]["overall"]
        return mock_data

def get_mock_analysis(resume_text, job_description):
    """
    Generates realistic mockup analysis based on the resume text content and job description.
    """
    # Quick simple parsing to find a name, email, etc.
    candidate_name = "Jane Doe"
    email = "jane.doe@example.com"
    phone = "+1 (555) 019-2834"
    
    lines = resume_text.split('\n')
    for line in lines[:5]:
        line_clean = line.strip()
        if len(line_clean) > 2 and '@' in line_clean:
            email = line_clean
        elif len(line_clean) > 2 and any(char.isdigit() for char in line_clean) and len(line_clean) < 20:
            phone = line_clean
        elif len(line_clean) > 3 and not candidate_name:
            candidate_name = line_clean

    job_title = "Full Stack Engineer"
    if "frontend" in resume_text.lower() or "react" in resume_text.lower():
        job_title = "Frontend Developer"
    elif "data" in resume_text.lower() or "python" in resume_text.lower():
        job_title = "Data Scientist / Backend Engineer"

    # Default mockup response
    is_jd = bool(job_description)
    ats_score = 72
    jd_match_score = 65 if is_jd else 0
    
    missing_kws = ["Docker", "Kubernetes", "GraphQL", "CI/CD Pipelines", "TypeScript"] if is_jd else ["TypeScript", "CI/CD", "AWS Cloud Services"]
    
    return {
        "candidate_name": candidate_name,
        "email": email,
        "phone": phone,
        "ats_score": ats_score,
        "jd_match_score": jd_match_score,
        "job_title": job_title,
        "missing_keywords": missing_kws,
        "skill_gap": {
            "missing_skills": ["Docker", "TypeScript", "CI/CD Pipelines"],
            "retained_skills": ["React", "JavaScript", "Python", "Flask", "SQL", "Git"],
            "recommendations": [
                "Implement a simple CI/CD workflow using GitHub Actions to deploy a project.",
                "Migrate one of your JavaScript projects to TypeScript to demonstrate industry-standard type safety.",
                "Learn Docker basics and write Dockerfiles for your current Flask application."
            ]
        },
        "suggestions": {
            "overall": "This is a strong starting resume with good coverage of Core Frontend/Backend languages. However, to stand out to modern tech companies, you should focus on adding cloud/infrastructure tools, writing impact-focused bullet points with measurable outcomes, and addressing key missing developer tooling like TypeScript and Docker.",
            "sections": {
                "summary": [
                    "Make the summary more impact-oriented. Instead of listing duties, highlight your key achievements and specializations.",
                    "Include years of experience and core tech stack directly in the first sentence."
                ],
                "experience": [
                    "Rewrite your bullet points using the Google X-Y-Z formula: Accomplished [X] as measured by [Y], by doing [Z].",
                    "Add numbers! Quantify speed improvements, user count, or cloud costs saved."
                ],
                "projects": [
                    "Include GitHub repository links and deployed website URLs for every project.",
                    "Explicitly name the database used (e.g., SQLite, PostgreSQL) and how it was modeled."
                ],
                "skills": [
                    "Group your skills into categories: Languages, Frameworks, Tools, and Databases.",
                    "Remove outdated or universal skills like 'Microsoft Office' or 'Windows' to save space."
                ]
            }
        }
    }
