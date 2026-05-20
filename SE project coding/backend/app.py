from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

# ✅ MySQL Connection
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="tiger",
    database="creditcard_db"
)

cursor = db.cursor()

# ✅ Payment API
@app.route('/process_payment', methods=['POST'])
def process_payment():
    print("API HIT")

    data = request.json
    print(data)

    card_name = data.get('card_name')
    card_number = data.get('card_number')
    expiry = data.get('expiry')
    cvv = data.get('cvv')
    amount = data.get('amount')

    query = """
    INSERT INTO payments (card_name, card_number, expiry, cvv, amount)
    VALUES (%s, %s, %s, %s, %s)
    """

    values = (card_name, card_number, expiry, cvv, amount)

    cursor.execute(query, values)
    db.commit()

    return jsonify({"success": True})

# ✅ Transaction API
@app.route('/transactions', methods=['GET'])
def transactions():
    cursor.execute("SELECT * FROM payments")
    data = cursor.fetchall()

    result = []
    for row in data:
        result.append({
            "id": row[0],
            "card_name": row[1],
            "card_number": row[2],
            "expiry": row[3],
            "cvv": row[4],
            "amount": row[5]
        })
        
    return jsonify(result)

@app.route('/register', methods=['POST'])
def register():
    data = request.json

    username = data['username']
    email = data['email']
    password = data['password']

    try:
        sql = "INSERT INTO users (username, email, password) VALUES (%s, %s, %s)"
        val = (username, email, password)
        
        cursor.execute(sql, val)
        db.commit()


        return jsonify({"message": "Registration successful!"})

    except Exception as e:
        return jsonify({"message": str(e)})

@app.route('/login', methods=['POST'])
def login():
    data = request.json

    username = data['username']
    password = data['password']

    sql = "SELECT * FROM users WHERE username=%s AND password=%s"
    cursor.execute(sql, (username, password))
    user = cursor.fetchone()

    if user:
        return jsonify({"success": True, "message": "Login successful"})
    else:
        return jsonify({"success": False, "message": "Invalid username or password"})
    
# ✅ Run Server
if __name__ == '__main__':
    app.run(debug=True)