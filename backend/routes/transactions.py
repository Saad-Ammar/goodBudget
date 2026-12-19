from models.user import User
from flask import Blueprint, request, jsonify, session
from extensions import db
from models.transaction import Transaction
transactions_bp = Blueprint("transactions", __name__)
from datetime import datetime
from models.allocate import Allocation
from models.envelopes import Envelope

@transactions_bp.route("/update_transaction", methods=["POST"])
def update_transaction():
    update_request = request.get_json()
    transaction_id = update_request.get("id")

    transaction = Transaction.query.filter_by(
        id=transaction_id,
        user_id=session["user_id"]
    ).first()

    if transaction is None:
        return jsonify({"message": "Transaction not found"}), 404

    transaction.payee = update_request.get("payee")
    transaction.amount = update_request.get("amount")
    transaction.type = update_request.get("type")
    transaction.transaction_date = datetime.strptime(
    update_request.get("transaction_date"), "%Y-%m-%d"
    ).date()
    db.session.commit()

    return jsonify({
        "message": "Transaction updated successfully"
    }), 200

@transactions_bp.route("/delete",methods=["POST"])
def del_transaction():
    det_request =request.get_json()
    transaction_id= det_request.get("id")
    transaction = Transaction.query.filter_by(
    id=transaction_id,
    user_id=session["user_id"]
    ).first()
    db.session.delete(transaction)
    db.session.commit()
    return jsonify({"message": "Transaction deleted successfully"}), 200
@transactions_bp.route("/get_transaction",methods=["GET"])
def get_transaction():
    transaction_list=[]
    
    transactions = Transaction.query.filter_by(user_id=session["user_id"]).all()
    for transaction in transactions:
        transaction_dictionary = {
        "id": transaction.id,
        "payee": transaction.payee,
        "amount":float(transaction.amount),
        "type": transaction.type,
        "transaction_date": transaction.transaction_date.strftime("%Y-%m-%d"),
        "envelope": transaction.envelope
        }
        transaction_list.append(transaction_dictionary)
    return jsonify(transaction_list)
  
@transactions_bp.route("/add_transaction",methods=["POST"])
def add_transaction():
    data=request.get_json()
    envelope=data["envelope"]
    payee=data["payee"]
    amount=data["amount"]
    type=data["type"]
    transaction_date=data["transaction_date"]
    
    new_transaction = Transaction(
            payee=payee,
            amount=amount,
            type=type,
            transaction_date=transaction_date,
            user_id=session["user_id"],
            envelope=envelope,
        )
    db.session.add(new_transaction)
    db.session.commit()
    return jsonify({
    "message": "Transaction added successfully"
    })
   
    
@transactions_bp.route("/total-income", methods=["GET"])
def total_income():
    income_transactions = Transaction.query.filter_by(
        user_id=session["user_id"],
        type="Income"
    ).all()

    total_income = sum(transaction.amount for transaction in income_transactions)
    return jsonify({"total_income": float(total_income)})


@transactions_bp.route("/total-expense", methods=["GET"])
def total_expense():
    expense_transactions = Transaction.query.filter_by(
        user_id=session["user_id"],
        type="Expense"
    ).all()

    total_expense = sum(transaction.amount for transaction in expense_transactions)
    return jsonify({"total_expense": float(total_expense)})


@transactions_bp.route("/available_balance", methods=["GET"])
def available_balance():
    income_transactions = Transaction.query.filter_by(
        user_id=session["user_id"],
        type="Income"
    ).all()

    expense_transactions = Transaction.query.filter_by(
        user_id=session["user_id"],
        type="Expense"
    ).all()

    total_income = sum(transaction.amount for transaction in income_transactions)
    total_expense = sum(transaction.amount for transaction in expense_transactions)

    return jsonify({
        "available_balance": float(total_income - total_expense)
    })
@transactions_bp.route("/allocate", methods=["POST"])
def allocation():
    
    data_allocate = request.get_json()

    for item in data_allocate:
        envelope_id = item["envelope_id"]
        amount = item["amount"]

        allocate = Allocation(
            user_id=session["user_id"],
            amount=amount,
            envelope_id=envelope_id
        )

        db.session.add(allocate)

    db.session.commit()

    return jsonify({
        "message": "allocate added successfully"
    })


@transactions_bp.route("/get_allocate", methods=["GET"])
def get_allocate():
    allocate_list = []

    get_allocate = Allocation.query.filter_by(
        user_id=session["user_id"]
    ).all()

    for allocate in get_allocate:
        allocate_dic = {
            "id": allocate.id,
            "envelope_id": allocate.envelope_id,
            "amount": float(allocate.amount)
        }

        allocate_list.append(allocate_dic)

    return jsonify(allocate_list)  
@transactions_bp.route("/envelope", methods=["POST"])
def envelope():
    data_envelope=request.get_json()
    newEnvelope=data_envelope["newEnvelope"]
    envelopeCategory=data_envelope["envelopeCategory"]
    startingAllocation=data_envelope["startingAllocation"]
    new_envelope= Envelope(
        user_id=session["user_id"],
        name=newEnvelope,
        category=envelopeCategory
    )
    db.session.add(new_envelope)
    db.session.commit()
    return jsonify({
    "message": "Envelope added successfully"
    })
   
@transactions_bp.route("/get_envelope", methods=["GET"])
def get_envelope():
    envelope_list = []

    get_envelope = Envelope.query.filter_by(
        user_id=session["user_id"]
    ).all()

    for envelope in get_envelope:
        envelope_dic = {
            "id": envelope.id,
            "name": envelope.name,
            "category": envelope.category
        }

        envelope_list.append(envelope_dic)

    return jsonify(envelope_list)
@transactions_bp.route("/user", methods=["GET"])
def user():
    
    user_id = session["user_id"]
    user = User.query.filter_by(id=user_id).first()
    if user is None:
      return jsonify({"message": "User not found"}), 404
    return jsonify(
        {"username": user.name}
    )