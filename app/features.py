from flask import Blueprint, request, jsonify
from flask_login import login_required, current_user
from .models import Product, Review, Wishlist
from . import db

features_bp = Blueprint('features', __name__, url_prefix='/api')

# ============ WISHLIST ENDPOINTS ============

@features_bp.route('/wishlist', methods=['GET'])
@login_required
def get_wishlist():
    """Get user's wishlist"""
    try:
        wishlist_items = Wishlist.query.filter_by(user_id=current_user.id).all()
        products = []
        
        for item in wishlist_items:
            if item.product:
                products.append({
                    'id': item.product.id,
                    'name': item.product.name,
                    'description': item.product.description,
                    'price': float(item.product.price),
                    'image_url': item.product.image_url,
                    'category': item.product.category,
                    'stock': item.product.stock,
                    'added_at': item.created_at.isoformat()
                })
        
        return jsonify({'success': True, 'wishlist': products})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@features_bp.route('/wishlist/add', methods=['POST'])
@login_required
def add_to_wishlist():
    """Add product to wishlist"""
    try:
        data = request.get_json()
        product_id = data.get('product_id')
        
        if not product_id:
            return jsonify({'success': False, 'message': 'Product ID is required'}), 400
        
        # Check if product exists
        product = Product.query.get(product_id)
        if not product:
            return jsonify({'success': False, 'message': 'Product not found'}), 404
        
        # Check if already in wishlist
        existing = Wishlist.query.filter_by(
            user_id=current_user.id,
            product_id=product_id
        ).first()
        
        if existing:
            return jsonify({'success': False, 'message': 'Product already in wishlist'}), 400
        
        # Add to wishlist
        wishlist_item = Wishlist(user_id=current_user.id, product_id=product_id)
        db.session.add(wishlist_item)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Added to wishlist'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500

@features_bp.route('/wishlist/remove/<int:product_id>', methods=['DELETE'])
@login_required
def remove_from_wishlist(product_id):
    """Remove product from wishlist"""
    try:
        wishlist_item = Wishlist.query.filter_by(
            user_id=current_user.id,
            product_id=product_id
        ).first()
        
        if not wishlist_item:
            return jsonify({'success': False, 'message': 'Product not in wishlist'}), 404
        
        db.session.delete(wishlist_item)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Removed from wishlist'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500

# ============ REVIEW ENDPOINTS ============

@features_bp.route('/products/<int:product_id>/reviews', methods=['GET'])
def get_product_reviews(product_id):
    """Get all reviews for a product"""
    try:
        product = Product.query.get_or_404(product_id)
        reviews = Review.query.filter_by(product_id=product_id).order_by(Review.created_at.desc()).all()
        
        review_list = []
        for review in reviews:
            review_list.append({
                'id': review.id,
                'user_id': review.user_id,
                'username': review.user.username if review.user else 'Anonymous',
                'rating': review.rating,
                'comment': review.comment,
                'created_at': review.created_at.isoformat()
            })
        
        return jsonify({
            'success': True,
            'reviews': review_list,
            'average_rating': product.average_rating,
            'review_count': product.review_count
        })
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@features_bp.route('/products/<int:product_id>/reviews', methods=['POST'])
@login_required
def add_review(product_id):
    """Add a review for a product"""
    try:
        data = request.get_json()
        rating = data.get('rating')
        comment = data.get('comment', '').strip()
        
        # Validation
        if not rating:
            return jsonify({'success': False, 'message': 'Rating is required'}), 400
        
        try:
            rating = int(rating)
            if rating < 1 or rating > 5:
                return jsonify({'success': False, 'message': 'Rating must be between 1 and 5'}), 400
        except (ValueError, TypeError):
            return jsonify({'success': False, 'message': 'Invalid rating value'}), 400
        
        # Check if product exists
        product = Product.query.get(product_id)
        if not product:
            return jsonify({'success': False, 'message': 'Product not found'}), 404
        
        # Check if user already reviewed this product
        existing_review = Review.query.filter_by(
            user_id=current_user.id,
            product_id=product_id
        ).first()
        
        if existing_review:
            # Update existing review
            existing_review.rating = rating
            existing_review.comment = comment
            message = 'Review updated'
        else:
            # Create new review
            review = Review(
                user_id=current_user.id,
                product_id=product_id,
                rating=rating,
                comment=comment
            )
            db.session.add(review)
            message = 'Review added'
        
        db.session.commit()
        
        return jsonify({'success': True, 'message': message})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500

@features_bp.route('/reviews/<int:review_id>', methods=['DELETE'])
@login_required
def delete_review(review_id):
    """Delete a review (only by the review author or admin)"""
    try:
        review = Review.query.get_or_404(review_id)
        
        # Check if user owns the review or is admin
        if review.user_id != current_user.id and not current_user.is_admin:
            return jsonify({'success': False, 'message': 'Unauthorized'}), 403
        
        db.session.delete(review)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Review deleted'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500

# ============ PRODUCT STATS ENDPOINT ============

@features_bp.route('/products/<int:product_id>/stats', methods=['GET'])
def get_product_stats(product_id):
    """Get product statistics including ratings distribution"""
    try:
        product = Product.query.get_or_404(product_id)
        reviews = Review.query.filter_by(product_id=product_id).all()
        
        # Calculate rating distribution
        rating_dist = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
        for review in reviews:
            rating_dist[review.rating] += 1
        
        return jsonify({
            'success': True,
            'average_rating': product.average_rating,
            'review_count': product.review_count,
            'rating_distribution': rating_dist
        })
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500
