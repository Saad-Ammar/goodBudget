import os

class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-secret-key")
    SQLALCHEMY_DATABASE_URI = "postgresql+psycopg2://postgres:pg09@localhost:5432/budget_app"
    SQLALCHEMY_TRACK_MODIFICATIONS = False