from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

def get_db():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    conn.execute("""
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        password TEXT
    )
    """)
    conn.commit()
    conn.close()

init_db()

@app.route("/register", methods=["POST"])
def register():
    data = request.json
    conn = get_db()

    conn.execute(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        (data["name"], data["email"], data["password"])
    )

    conn.commit()
    conn.close()

    return jsonify({"status":"registered"})


@app.route("/login", methods=["POST"])
def login():

    data = request.json

    conn = get_db()

    user = conn.execute(
        "SELECT * FROM users WHERE email=? AND password=?",
        (data["email"],data["password"])
    ).fetchone()

    if user:
        return jsonify({"success":True})

    return jsonify({"success":False})


@app.route("/users")
def users():

    conn = get_db()

    users = conn.execute("SELECT name,email FROM users").fetchall()

    result = [dict(u) for u in users]

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)