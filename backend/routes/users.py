from flask import Blueprint, request, jsonify,session
from werkzeug.security import generate_password_hash,check_password_hash
from extensions import db
from models.user import User

users_bp = Blueprint("users", __name__)
@users_bp.route("/signup", methods=["POST"])
def signup():
    data= request.get_json()
    name = data["name"]
    email = data["email"]
    password = data["password"]
    hashed_password = generate_password_hash(password)
    new_user = User(
    name=name,
    email=email,
    password_hash=hashed_password
    )
    existing_user = User.query.filter_by(email=email).first()

    if existing_user:
        return jsonify({"message": "Email already exists"})
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({"message":  "Signup successful"})
@users_bp.route("/logout",methods=["POST"])
def logout():
    session.clear()
    return jsonify({"messege":  "Logout successful"})
@users_bp.route("/check-session", methods=["GET"])
def check_session():
    if "user_id" in session:
        return jsonify({"logged_in": True})
    else:
        return jsonify({"logged_in": False}) 
@users_bp.route("/login", methods=["POST"])
def login():
    recieve_data = request.get_json()
    email = recieve_data["email"]
    password = recieve_data["password"]

    email_fetch = User.query.filter_by(email=email).first()

    if email_fetch is None:
        return jsonify({"message": "Invalid Email"})

    if not check_password_hash(email_fetch.password_hash, password):
        return jsonify({"message": "Invalid Password"})

    session["user_id"] = email_fetch.id

    return jsonify({"message": "Login successful"})