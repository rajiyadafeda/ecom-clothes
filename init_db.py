#!/usr/bin/env python3
"""
Database initialization script for Ecom Clothes
This script creates sample products and an admin user
"""

import os
import sys
from datetime import datetime

# Add the app directory to the Python path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'app'))

from app import create_app, db
from app.models import User, Product

def create_admin_user():
    """Create an admin user"""
    admin_username = os.getenv('ADMIN_USERNAME', 'admin')
    admin_email = os.getenv('ADMIN_EMAIL', 'admin@ecomclothes.com')
    admin_password = os.getenv('ADMIN_PASSWORD', 'admin123')
    
    # Check if admin user already exists
    existing_admin = User.query.filter_by(username=admin_username).first()
    if existing_admin:
        print(f"Admin user '{admin_username}' already exists")
        return existing_admin
    
    # Create admin user
    admin_user = User(
        username=admin_username,
        email=admin_email,
        is_admin=True
    )
    admin_user.set_password(admin_password)
    
    db.session.add(admin_user)
    db.session.commit()
    
    print(f"Admin user '{admin_username}' created successfully")
    return admin_user

def create_sample_products():
    """Create sample products"""
    sample_products = [
        {
            'name': 'Classic White T-Shirt',
            'description': 'Soft cotton white t-shirt perfect for everyday wear. Made from 100% organic cotton for comfort and durability.',
            'price': 299.00,
            'image_url': 'https://via.placeholder.com/400x400/ffffff/000000?text=White+T-Shirt',
            'category': 'Tops',
            'stock': 50
        },
        {
            'name': 'Blue Denim Jacket',
            'description': 'Classic blue denim jacket with a modern fit. Perfect for layering and adding style to any outfit.',
            'price': 1999.00,
            'image_url': 'https://via.placeholder.com/400x400/4169E1/ffffff?text=Denim+Jacket',
            'category': 'Outerwear',
            'stock': 25
        },
        {
            'name': 'Black Joggers',
            'description': 'Comfortable black joggers with elastic waistband and cuffs. Perfect for casual wear or workouts.',
            'price': 799.00,
            'image_url': 'https://via.placeholder.com/400x400/000000/ffffff?text=Black+Joggers',
            'category': 'Bottoms',
            'stock': 40
        },
        {
            'name': 'Red Hoodie',
            'description': 'Warm red hoodie with kangaroo pocket and adjustable hood. Unisex design for ultimate comfort.',
            'price': 1299.00,
            'image_url': 'https://via.placeholder.com/400x400/DC143C/ffffff?text=Red+Hoodie',
            'category': 'Tops',
            'stock': 30
        },
        {
            'name': 'White Sneakers',
            'description': 'Classic white sneakers with comfortable sole and breathable material. Perfect for daily wear.',
            'price': 1599.00,
            'image_url': 'https://via.placeholder.com/400x400/ffffff/000000?text=White+Sneakers',
            'category': 'Accessories',
            'stock': 35
        },
        {
            'name': 'Green Cargo Pants',
            'description': 'Military-style green cargo pants with multiple pockets. Durable and functional design.',
            'price': 899.00,
            'image_url': 'https://via.placeholder.com/400x400/228B22/ffffff?text=Cargo+Pants',
            'category': 'Bottoms',
            'stock': 20
        },
        {
            'name': 'Gray Sweatshirt',
            'description': 'Soft gray sweatshirt with ribbed cuffs and hem. Perfect for layering or wearing alone.',
            'price': 699.00,
            'image_url': 'https://via.placeholder.com/400x400/808080/ffffff?text=Gray+Sweatshirt',
            'category': 'Tops',
            'stock': 45
        },
        {
            'name': 'Black Leather Jacket',
            'description': 'Stylish black leather jacket with zipper closure and multiple pockets. Classic biker style.',
            'price': 2999.00,
            'image_url': 'https://via.placeholder.com/400x400/000000/ffffff?text=Leather+Jacket',
            'category': 'Outerwear',
            'stock': 15
        },
        {
            'name': 'Blue Jeans',
            'description': 'Classic blue jeans with straight fit and comfortable stretch material. Perfect for any occasion.',
            'price': 1199.00,
            'image_url': 'https://via.placeholder.com/400x400/0000FF/ffffff?text=Blue+Jeans',
            'category': 'Bottoms',
            'stock': 60
        },
        {
            'name': 'White Polo Shirt',
            'description': 'Classic white polo shirt with collar and button placket. Perfect for smart casual occasions.',
            'price': 599.00,
            'image_url': 'https://via.placeholder.com/400x400/ffffff/000000?text=Polo+Shirt',
            'category': 'Tops',
            'stock': 55
        },
        {
            'name': 'Black Baseball Cap',
            'description': 'Adjustable black baseball cap with embroidered logo. Perfect for sun protection and style.',
            'price': 399.00,
            'image_url': 'https://via.placeholder.com/400x400/000000/ffffff?text=Baseball+Cap',
            'category': 'Accessories',
            'stock': 80
        },
        {
            'name': 'Navy Blue Blazer',
            'description': 'Professional navy blue blazer with notch lapels and two-button closure. Perfect for business casual.',
            'price': 2499.00,
            'image_url': 'https://via.placeholder.com/400x400/000080/ffffff?text=Navy+Blazer',
            'category': 'Outerwear',
            'stock': 12
        }
    ]
    
    created_count = 0
    for product_data in sample_products:
        # Check if product already exists
        existing_product = Product.query.filter_by(name=product_data['name']).first()
        if existing_product:
            print(f"Product '{product_data['name']}' already exists")
            continue
        
        product = Product(**product_data)
        db.session.add(product)
        created_count += 1
    
    if created_count > 0:
        db.session.commit()
        print(f"Created {created_count} sample products")
    else:
        print("All sample products already exist")

def main():
    """Main initialization function"""
    app = create_app()
    
    with app.app_context():
        print("Initializing database...")
        
        # Create tables
        db.create_all()
        print("Database tables created/verified")
        
        # Create admin user
        create_admin_user()
        
        # Create sample products
        create_sample_products()
        
        print("\nDatabase initialization completed!")
        print("\nAdmin credentials:")
        print(f"Username: {os.getenv('ADMIN_USERNAME', 'admin')}")
        print(f"Email: {os.getenv('ADMIN_EMAIL', 'admin@ecomclothes.com')}")
        print(f"Password: {os.getenv('ADMIN_PASSWORD', 'admin123')}")
        print("\nYou can now run the application with: python run.py")

if __name__ == '__main__':
    main()


