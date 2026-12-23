from dotenv import load_dotenv
load_dotenv()

from flask import Flask
from extensions import db
from config import Config
from routes.users import users_bp
from routes.transactions import transactions_bp
from models.user import User
from models.transaction import Transaction
from models.allocate import Allocation
from models.envelopes import Envelope
from flask_migrate import Migrate
from routes.chat import chat_bp
from models.chat import ChatMessage
app = Flask(__name__)


app.config.from_object(Config)
db.init_app(app)
migrate = Migrate(app, db)
app.register_blueprint(users_bp)
app.register_blueprint(transactions_bp)
app.register_blueprint(chat_bp)
print(app.url_map)

if __name__ == "__main__":
    app.run(port=5001, debug=True)