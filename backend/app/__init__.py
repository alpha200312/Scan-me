from sqlalchemy import text
from flask import Flask
from flask_cors import CORS
import os
from dotenv import load_dotenv
from app.database.db import db
from app.routes.product_routes import product_bp

load_dotenv()

def create_app():
    print("Creating Flask app...")
    app=Flask(__name__)
    CORS(app)
    app.config['SQLALCHEMY_DATABASE_URI'] =os.getenv("DATABASE_URL")
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    db.init_app(app)
    
    with app.app_context():
        try:
            db.session.execute(text("SELECT 1"))
            print("✅ Database connected successfully!")
        except Exception as e:
            print("❌ Database connection failed!")
            print(e)
    
    
    app.register_blueprint(product_bp)
    print("Flask app created successfully!")
    return app