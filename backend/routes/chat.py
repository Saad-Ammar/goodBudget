
from flask import Blueprint, request, jsonify, session
from extensions import db
from models.chat import ChatMessage
from models.transaction import Transaction
import requests
import json
from models.user import User
from models.envelopes import Envelope
from models.allocate import Allocation
import time
chat_bp = Blueprint("chat", __name__)

@chat_bp.route("/chat", methods=["POST"])
def chat():
    chat_messege = request.get_json()

    new_message = ChatMessage(
        user_id=session["user_id"],
        message=chat_messege["message"],
        role="user"
    )

    db.session.add(new_message)
    db.session.commit()

    transactions = Transaction.query.filter_by(
        user_id=session["user_id"]
    ).all()
    total_income = sum(
    float(item.amount)
    for item in transactions
    if item.type.strip().lower() == "income"
    )
    total_expense = sum(
    float(item.amount)
    for item in transactions
    if item.type.strip().lower() == "expense"
    )
    available_balance = total_income - total_expense
    transaction_count = len(transactions)

    total_transaction_amount = sum(
    float(item.amount)
    for item in transactions
    )
    transaction_data = []

    for item in transactions:
        transaction = {
            "date": str(item.transaction_date),
            "type": item.type,
            "payee": item.payee,
            "amount": float(item.amount),
            "envelope": item.envelope
        }

        transaction_data.append(transaction)

    user = User.query.filter_by(
        id=session["user_id"]
    ).first()

    user_data = []

    if user:
        user_info = {
            "name": user.name,
            "email": user.email
        }

        user_data.append(user_info)

    envelopes = Envelope.query.filter_by(
        user_id=session["user_id"]
    ).all()

    envelope_data = []

    for item in envelopes:
        envelope = {
            "id": item.id,
            "name": item.name,
            "category": item.category
        }

        envelope_data.append(envelope)

    allocations = Allocation.query.filter_by(
        user_id=session["user_id"]
    ).all()

    allocation_data = []

    for item in allocations:
        allocation = {
            "envelope_id": item.envelope_id,
            "amount": float(item.amount)
        }

        allocation_data.append(allocation)

    database_data = {
    "user": user_data,
    "transactions": transaction_data,
    "envelopes": envelope_data,
    "allocations": allocation_data,
    "total_income": total_income,
    "total_expense": total_expense,
    "available_balance": available_balance,
    "transaction_count": transaction_count,
    "total_transaction_amount": total_transaction_amount
    }

    database_json = json.dumps(database_data)
    print("Database data size:", len(database_json))
    start_time = time.time()
    response = requests.post(
        "http://localhost:11434/api/chat",
        json={
            "model": "qwen2.5:1.5b",
            "messages": [
                {
                    "role": "system",
                    "content": """
                You are a GoodBudget assistant.
                
                You will receive database data containing:
                users, transactions, envelopes, and allocations.
                
                IMPORTANT RULES:
                
                1. Understand the user's question and answer using the provided database data.
                2. Use only the provided database data.
                3. Do not make up information.
                4. Never calculate income, expense, or balance yourself.
                5. Use these pre-calculated values directly:
                   - total_income
                   - total_expense
                   - available_balance
                6. Never change or guess these calculated values.
                7. For transaction questions, use the transactions list.
                8. If the user asks how many transactions they have, count the transactions in the list.
                9. If the user asks for the total amount of all transactions, add the amounts from the transactions list.
                10. For envelope questions, use the envelopes and allocations data.
                11. Answer in the same language as the user's question.
                12. Keep answers short and simple (1-3 sentences).
                13. Give direct answers only.
                14. For numerical questions, provide the result first.
                15. Do not explain calculations unless the user asks.
                16. Avoid unnecessary words and details.
                """
                },
                {
                    "role": "user",
                    "content": f"""
                    User Question:
                    {chat_messege["message"]}

                    Database Data:
                    {database_json}
                    """
                }
            ],
            "stream": False
        }
    )
    print("Ollama response time:", time.time() - start_time)
    final_answer = response.json()["message"]["content"]

    new_message2 = ChatMessage(
        user_id=session["user_id"],
        message=final_answer,
        role="assistant"
    )

    db.session.add(new_message2)
    db.session.commit()

    return jsonify({
        "message": final_answer
    })
@chat_bp.route("/chat-history", methods=["GET"])
def get_chat_history():
    messages = ChatMessage.query.filter_by(
        user_id=session["user_id"]
    ).all()

    return jsonify({
        "messages": [
            {
                "message": item.message,
                "role": item.role
            }
            for item in messages
        ]
    })