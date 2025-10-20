from flask import Blueprint, request, jsonify
from .models import User
from . import db, limiter
from flask_login import login_user, logout_user, login_required, current_user

auth_bp = Blueprint('auth', __name__, url_prefix='')

# ============ API ENDPOINTS FOR REACT FRONTEND ============

@auth_bp.route('/api/auth/login', methods=['POST'])
@limiter.limit("10 per minute")
def api_login():
    """Login API endpoint"""
    try:
        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'message': 'No data provided'}), 400
        
        username = data.get('username', '').strip()
        password = data.get('password', '')
        
        if not username or not password:
            return jsonify({'success': False, 'message': 'Username and password are required'}), 400
        
        user = User.query.filter((User.username==username)|(User.email==username)).first()
        if user and user.check_password(password):
            login_user(user)
            return jsonify({
                'success': True, 
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                    'is_admin': user.is_admin
                }
            })
        else:
            return jsonify({'success': False, 'message': 'Invalid username or password'}), 401
    
    except Exception as e:
        return jsonify({'success': False, 'message': 'An error occurred during login'}), 500

@auth_bp.route('/api/auth/register', methods=['POST'])
@limiter.limit("5 per hour")
def api_register():
    """Register API endpoint"""
    try:
        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'message': 'No data provided'}), 400
        
        username = data.get('username', '').strip()
        email = data.get('email', '').strip()
        password = data.get('password', '')
        
        # Validation
        errors = []
        
        if not username:
            errors.append('Username is required')
        elif len(username) < 3:
            errors.append('Username must be at least 3 characters long')
        elif len(username) > 80:
            errors.append('Username must be less than 80 characters')
        
        if not email:
            errors.append('Email is required')
        elif '@' not in email or len(email) < 5:
            errors.append('Please enter a valid email address')
        elif len(email) > 120:
            errors.append('Email must be less than 120 characters')
        
        if not password:
            errors.append('Password is required')
        elif len(password) < 6:
            errors.append('Password must be at least 6 characters long')
        
        # Check if user already exists
        if User.query.filter((User.username==username)|(User.email==email)).first():
            errors.append('Username or email already exists')
        
        if errors:
            return jsonify({'success': False, 'message': '; '.join(errors)}), 400
        
        try:
            user = User(username=username, email=email)
            user.set_password(password)
            db.session.add(user)
            db.session.commit()
            
            # Auto-login after registration
            login_user(user)
            
            return jsonify({
                'success': True,
                'message': 'Account created successfully!',
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                    'is_admin': user.is_admin
                }
            })
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': 'An error occurred while creating your account'}), 500
    
    except Exception as e:
        return jsonify({'success': False, 'message': 'An error occurred during registration'}), 500

@auth_bp.route('/api/auth/logout', methods=['POST'])
@login_required
def api_logout():
    """Logout API endpoint"""
    try:
        logout_user()
        return jsonify({'success': True, 'message': 'Logged out successfully'})
    except Exception as e:
        return jsonify({'success': False, 'message': 'An error occurred during logout'}), 500

@auth_bp.route('/api/auth/me', methods=['GET'])
def api_current_user():
    """Get current logged in user"""
    if current_user.is_authenticated:
        return jsonify({
            'success': True,
            'user': {
                'id': current_user.id,
                'username': current_user.username,
                'email': current_user.email,
                'is_admin': current_user.is_admin
            }
        })
    else:
        return jsonify({'success': False, 'message': 'Not authenticated'}), 401
