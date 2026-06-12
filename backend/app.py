import os
import tempfile
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import database and analyzer modules
from database import init_db, save_analysis, get_all_analyses, get_analysis_by_id, delete_analysis
from parser import extract_text
from gemini_analyzer import analyze_resume_with_gemini

# Initialize Database
init_db()

app = Flask(__name__)
# Enable CORS for all routes (specifically for Vite frontend running on local ports)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Configuration
ALLOWED_EXTENSIONS = {'pdf', 'docx', 'doc'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "message": "ResumeAI Backend is running."})

@app.route('/api/analyze', methods=['POST'])
def analyze_resume():
    if 'file' not in request.files:
        return jsonify({"error": "No file part in the request"}), 400
        
    file = request.files['file']
    job_description = request.form.get('job_description', '').strip()
    
    if file.filename == '':
        return jsonify({"error": "No file selected for uploading"}), 400
        
    if not allowed_file(file.filename):
        return jsonify({"error": "Invalid file type. Only PDF and DOCX files are allowed."}), 400
        
    try:
        # Create a temporary file to parse
        suffix = '.' + file.filename.rsplit('.', 1)[1].lower()
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as temp_file:
            temp_path = temp_file.name
            file.save(temp_path)
            
        # Extract text from the resume file
        resume_text = extract_text(temp_path)
        
        if not resume_text:
            return jsonify({"error": "Could not extract text from the document. Please ensure it is not scanned or password-protected."}), 400
            
        # Run AI analysis using Gemini (or fallback mock)
        analysis_result = analyze_resume_with_gemini(resume_text, job_description)
        
        # Add metadata
        analysis_result['file_name'] = file.filename
        
        # Save to SQLite database
        db_id = save_analysis(analysis_result)
        analysis_result['id'] = db_id
        
        return jsonify(analysis_result), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500
        
    finally:
        # Clean up temporary file
        if 'temp_path' in locals() and os.path.exists(temp_path):
            os.remove(temp_path)

@app.route('/api/history', methods=['GET'])
def get_history():
    try:
        history = get_all_analyses()
        return jsonify(history), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/analysis/<int:analysis_id>', methods=['GET'])
def get_analysis(analysis_id):
    try:
        analysis = get_analysis_by_id(analysis_id)
        if not analysis:
            return jsonify({"error": "Analysis report not found"}), 404
        return jsonify(analysis), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/analysis/<int:analysis_id>', methods=['DELETE'])
def delete_analysis_record(analysis_id):
    try:
        deleted = delete_analysis(analysis_id)
        if not deleted:
            return jsonify({"error": "Analysis report not found or already deleted"}), 404
        return jsonify({"message": "Successfully deleted the analysis report"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    port = int(os.getenv("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
