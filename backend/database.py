import sqlite3
import os
import json
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'database.db')

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS analyses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            candidate_name TEXT,
            email TEXT,
            phone TEXT,
            ats_score INTEGER,
            jd_match_score INTEGER,
            job_title TEXT,
            missing_keywords TEXT,
            skill_gap TEXT,
            suggestions TEXT,
            file_name TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def save_analysis(data):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Serialize JSON fields if they are dicts or lists
    missing_keywords = json.dumps(data.get('missing_keywords', []))
    skill_gap = json.dumps(data.get('skill_gap', {}))
    suggestions = json.dumps(data.get('suggestions', {}))
    
    cursor.execute('''
        INSERT INTO analyses (
            candidate_name, email, phone, ats_score, jd_match_score, job_title, 
            missing_keywords, skill_gap, suggestions, file_name, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        data.get('candidate_name'),
        data.get('email'),
        data.get('phone'),
        data.get('ats_score'),
        data.get('jd_match_score'),
        data.get('job_title'),
        missing_keywords,
        skill_gap,
        suggestions,
        data.get('file_name'),
        datetime.utcnow().isoformat()
    ))
    
    analysis_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return analysis_id

def get_all_analyses():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''
        SELECT id, candidate_name, email, phone, ats_score, jd_match_score, job_title, file_name, created_at 
        FROM analyses 
        ORDER BY created_at DESC
    ''')
    rows = cursor.fetchall()
    conn.close()
    
    analyses = []
    for row in rows:
        analyses.append(dict(row))
    return analyses

def get_analysis_by_id(analysis_id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM analyses WHERE id = ?', (analysis_id,))
    row = cursor.fetchone()
    conn.close()
    
    if row is None:
        return None
        
    data = dict(row)
    # Deserialize JSON fields
    try:
        data['missing_keywords'] = json.loads(data['missing_keywords'])
    except Exception:
        data['missing_keywords'] = []
        
    try:
        data['skill_gap'] = json.loads(data['skill_gap'])
    except Exception:
        data['skill_gap'] = {}
        
    try:
        data['suggestions'] = json.loads(data['suggestions'])
    except Exception:
        data['suggestions'] = {}
        
    return data

def delete_analysis(analysis_id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM analyses WHERE id = ?', (analysis_id,))
    deleted = cursor.rowcount > 0
    conn.commit()
    conn.close()
    return deleted
