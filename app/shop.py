from flask import Blueprint, request, jsonify, session
from .models import Product, Order, OrderItem
from . import db
from flask_login import login_required, current_user

shop_bp = Blueprint('shop', __name__, url_prefix='')

def _get_cart():
    return session.get('cart', {})

def _save_cart(cart):
    session['cart'] = cart
    session.modified = True

# ============ DEFAULT ROUTE ============

@shop_bp.route('/')
def index():
    """Default route - API status and information"""
    return jsonify({
        'message': 'Ecom Clothes API Server',
        'version': '2.0',
        'status': 'running',
        'frontend': 'http://localhost:3000',
        'documentation': {
            'features': 'See MODERN_FEATURES.md for complete API documentation',
            'setup': 'See RUN_STEPS.md for setup instructions'
        },
        'endpoints': {
            'products': '/api/products',
            'auth': {
                'login': '/api/auth/login',
                'register': '/api/auth/register',
                'logout': '/api/auth/logout',
                'current_user': '/api/auth/me'
            },
            'cart': {
                'get': '/api/cart',
                'add': '/api/cart/add',
                'update': '/api/cart/update'
            },
            'wishlist': {
                'get': '/api/wishlist',
                'add': '/api/wishlist/add',
                'remove': '/api/wishlist/remove/:id'
            },
            'reviews': {
                'get_product_reviews': '/api/products/:id/reviews',
                'add_review': '/api/products/:id/reviews (POST)',
                'delete_review': '/api/reviews/:id (DELETE)',
                'get_stats': '/api/products/:id/stats'
            },
            'orders': '/api/orders'
        },
        'features': [
            'Dark mode support',
            'Wishlist functionality',
            'Product reviews & ratings',
            'Toast notifications',
            'Price filtering',
            'Real-time search',
            'Rate limiting',
            'User authentication'
        ],
        'note': 'This is the API backend. Visit http://localhost:3000 for the React frontend.'
    }), 200

@shop_bp.route('/health')
def health_check():
    """Health check endpoint for monitoring"""
    return jsonify({
        'status': 'healthy',
        'service': 'ecom-clothes-api',
        'version': '2.0'
    }), 200

# Legacy template routes removed - using React frontend
# All functionality now available through /api/ endpoints below

@shop_bp.route('/api/products')
def api_products():
    q = request.args.get('q', '').strip()
    category = request.args.get('category')
    query = Product.query
    if q:
        query = query.filter(Product.name.ilike(f'%{q}%'))
    if category:
        query = query.filter(Product.category==category)
    results = query.all()
    out = []
    for p in results:
        out.append({
            'id': p.id,
            'name': p.name,
            'description': p.description,
            'price': float(p.price),
            'image_url': p.image_url,
            'category': p.category,
            'stock': p.stock
        })
    return jsonify(out)

@shop_bp.route('/api/products/<int:product_id>')
def api_product_detail(product_id):
    product = Product.query.get_or_404(product_id)
    return jsonify({
        'id': product.id,
        'name': product.name,
        'description': product.description,
        'price': float(product.price),
        'image_url': product.image_url,
        'category': product.category,
        'stock': product.stock,
        'average_rating': product.average_rating,
        'review_count': product.review_count
    })

@shop_bp.route('/api/cart/add', methods=['POST'])
def api_cart_add():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'message': 'No data provided'}), 400
        
        product_id = data.get('product_id')
        qty = data.get('qty', 1)
        
        if not product_id:
            return jsonify({'success': False, 'message': 'Product ID is required'}), 400
        
        try:
            qty = int(qty)
            if qty <= 0:
                return jsonify({'success': False, 'message': 'Quantity must be positive'}), 400
        except (ValueError, TypeError):
            return jsonify({'success': False, 'message': 'Invalid quantity'}), 400
        
        # Check if product exists and has stock
        product = Product.query.get(int(product_id))
        if not product:
            return jsonify({'success': False, 'message': 'Product not found'}), 404
        
        if product.stock is not None and product.stock <= 0:
            return jsonify({'success': False, 'message': 'Product is out of stock'}), 400
        
        cart = _get_cart()
        current_qty = cart.get(str(product_id), 0)
        new_qty = current_qty + qty
        
        # Check stock availability
        if product.stock is not None and new_qty > product.stock:
            return jsonify({'success': False, 'message': f'Only {product.stock} items available in stock'}), 400
        
        cart[str(product_id)] = new_qty
        _save_cart(cart)
        return jsonify({'success': True, 'cart': cart})
    
    except Exception as e:
        return jsonify({'success': False, 'message': 'An error occurred while adding to cart'}), 500

@shop_bp.route('/api/cart', methods=['GET'])
def api_cart():
    cart = _get_cart()
    items = []
    total = 0.0
    for pid, qty in cart.items():
        p = Product.query.get(int(pid))
        if not p:
            continue
        items.append({
            'product_id': p.id,
            'name': p.name,
            'image_url': p.image_url,
            'price': float(p.price),
            'qty': qty,
            'subtotal': float(p.price) * qty
        })
        total += float(p.price) * qty
    return jsonify({'items': items, 'total': total})

@shop_bp.route('/api/cart/update', methods=['POST'])
def api_cart_update():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'message': 'No data provided'}), 400
        
        product_id = data.get('product_id')
        qty = data.get('qty', 0)
        
        if not product_id:
            return jsonify({'success': False, 'message': 'Product ID is required'}), 400
        
        try:
            qty = int(qty)
            if qty < 0:
                return jsonify({'success': False, 'message': 'Quantity cannot be negative'}), 400
        except (ValueError, TypeError):
            return jsonify({'success': False, 'message': 'Invalid quantity'}), 400
        
        # Check if product exists
        product = Product.query.get(int(product_id))
        if not product:
            return jsonify({'success': False, 'message': 'Product not found'}), 404
        
        cart = _get_cart()
        
        if qty <= 0:
            cart.pop(str(product_id), None)
        else:
            # Check stock availability
            if product.stock is not None and qty > product.stock:
                return jsonify({'success': False, 'message': f'Only {product.stock} items available in stock'}), 400
            cart[str(product_id)] = qty
        
        _save_cart(cart)
        return jsonify({'success': True, 'cart': cart})
    
    except Exception as e:
        return jsonify({'success': False, 'message': 'An error occurred while updating cart'}), 500

@shop_bp.route('/cart')
def cart_page():
    # Legacy route - frontend now uses React
    return jsonify({'message': 'Use React frontend at http://localhost:3000/cart'}), 200

@shop_bp.route('/checkout', methods=['GET','POST'])
@login_required
def checkout():
    if request.method == 'GET':
        # Legacy route - frontend now uses React
        return jsonify({'message': 'Use React frontend at http://localhost:3000/checkout'}), 200
    
    if request.method == 'POST':
        try:
            data = request.get_json()
            if not data:
                return jsonify({'success': False, 'message': 'No data provided'}), 400
            
            shipping_address = data.get('shipping_address', '').strip()
            if not shipping_address:
                return jsonify({'success': False, 'message': 'Shipping address is required'}), 400
            
            cart = _get_cart()
            if not cart:
                return jsonify({'success': False, 'message': 'Cart is empty'}), 400
            
            # Validate cart items and check stock
            total = 0.0
            order_items = []
            
            for pid, qty in cart.items():
                product = Product.query.get(int(pid))
                if not product:
                    return jsonify({'success': False, 'message': f'Product with ID {pid} not found'}), 404
                
                if product.stock is not None and qty > product.stock:
                    return jsonify({'success': False, 'message': f'Not enough stock for {product.name}. Available: {product.stock}'}), 400
                
                price_each = float(product.price)
                subtotal = price_each * qty
                total += subtotal
                
                order_items.append({
                    'product': product,
                    'qty': qty,
                    'price_each': price_each,
                    'subtotal': subtotal
                })
            
            # Create order
            order = Order(
                user_id=current_user.id,
                shipping_address=shipping_address,
                total=total
            )
            db.session.add(order)
            db.session.flush()  # Get the order ID
            
            # Create order items and update stock
            for item in order_items:
                order_item = OrderItem(
                    order_id=order.id,
                    product_id=item['product'].id,
                    qty=item['qty'],
                    price_each=item['price_each']
                )
                db.session.add(order_item)
                
                # Update stock
                if item['product'].stock is not None:
                    item['product'].stock = max(0, item['product'].stock - item['qty'])
            
            db.session.commit()
            session.pop('cart', None)
            
            return jsonify({'success': True, 'order_id': order.id})
        
        except Exception as e:
            db.session.rollback()
            return jsonify({'success': False, 'message': 'An error occurred while processing your order'}), 500

@shop_bp.route('/api/orders', methods=['POST'])
@login_required
def api_create_order():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'success': False, 'message': 'No data provided'}), 400
        
        shipping_address = data.get('shipping_address', '').strip()
        if not shipping_address:
            return jsonify({'success': False, 'message': 'Shipping address is required'}), 400
        
        cart = _get_cart()
        if not cart:
            return jsonify({'success': False, 'message': 'Cart is empty'}), 400
        
        # Validate cart items and check stock
        total = 0.0
        order_items = []
        
        for pid, qty in cart.items():
            product = Product.query.get(int(pid))
            if not product:
                return jsonify({'success': False, 'message': f'Product with ID {pid} not found'}), 404
            
            if product.stock is not None and qty > product.stock:
                return jsonify({'success': False, 'message': f'Not enough stock for {product.name}. Available: {product.stock}'}), 400
            
            price_each = float(product.price)
            subtotal = price_each * qty
            total += subtotal
            
            order_items.append({
                'product': product,
                'qty': qty,
                'price_each': price_each,
                'subtotal': subtotal
            })
        
        # Create order
        order = Order(
            user_id=current_user.id,
            shipping_address=shipping_address,
            total=total
        )
        db.session.add(order)
        db.session.flush()  # Get the order ID
        
        # Create order items and update stock
        for item in order_items:
            order_item = OrderItem(
                order_id=order.id,
                product_id=item['product'].id,
                qty=item['qty'],
                price_each=item['price_each']
            )
            db.session.add(order_item)
            
            # Update stock
            if item['product'].stock is not None:
                item['product'].stock = max(0, item['product'].stock - item['qty'])
        
        db.session.commit()
        session.pop('cart', None)
        
        return jsonify({'success': True, 'order_id': order.id})
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': 'An error occurred while processing your order'}), 500
