from extensions import db

class Allocation(db.Model):
    __tablename__ = "allocations"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    envelope_id = db.Column(db.Integer, db.ForeignKey("envelopes.id"), nullable=False)
    amount = db.Column(db.Numeric(10, 2), nullable=False)