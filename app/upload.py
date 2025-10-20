import os
from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
from .models import Product
from . import db

# Create uploads directory if it doesn't exist
UPLOAD_FOLDER = 'app/static/uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def create_upload_blueprint():
    upload_bp = Blueprint('upload', __name__, url_prefix='/api')
    
    @upload_bp.route('/upload', methods=['POST'])
    def upload_file():
        if 'file' not in request.files:
            return jsonify({'success': False, 'message': 'No file provided'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'success': False, 'message': 'No file selected'}), 400
        
        if file and allowed_file(file.filename):
            # Create uploads directory if it doesn't exist
            os.makedirs(UPLOAD_FOLDER, exist_ok=True)
            
            filename = secure_filename(file.filename)
            # Add timestamp to make filename unique
            from datetime import datetime
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S_')
            filename = timestamp + filename
            
            filepath = os.path.join(UPLOAD_FOLDER, filename)
            file.save(filepath)
            
            # Return the URL path
            image_url = f'/static/uploads/{filename}'
            return jsonify({
                'success': True, 
                'image_url': image_url,
                'filename': filename
            })
        
        return jsonify({'success': False, 'message': 'Invalid file type'}), 400
    
    return upload_bp

