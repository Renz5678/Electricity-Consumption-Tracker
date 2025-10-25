from flask import Flask, redirect, request, url_for, render_template, jsonify
from model import Consumption
from flask_cors import CORS
import mysql.connector as connector

conn = connector.connect (
    host="localhost",
    user="root",
    password="cookieboy1202",
    database="new_db"
)

cursor = conn.cursor()

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "http://127.0.0.1:5500"}})

def insert_device(device: Consumption): 
    query = "INSERT INTO consumption (deviceName, deviceType, wattage, hours) VALUES (%s, %s, %s, %s)"
    values = (device.deviceName, device.deviceType, device.wattage, device.hours)
    cursor.execute(query, values)
    conn.commit()
    return cursor.lastrowid

@app.route("/")
def hello_world():
    return "<h1>Hello, World!</h1>"

@app.route("/add_device", methods=["POST"])
def add_device():
    data = request.json
    device = Consumption (
        deviceName=data["deviceName"],
        deviceType=data["deviceType"],
        wattage=float(data["wattage"]),
        hours=float(data["hours"])
    )

    new_id = insert_device(device)
    return jsonify({"message": "Device inserted", "id":new_id})

@app.route("/get_devices", methods=["GET"])
def get_devices():
    query = "SELECT * FROM consumption;"
    cursor.execute(query)
    rows = cursor.fetchall()

    devices = []
    for row in rows:
        devices.append({
            "deviceName": row[1],
            "deviceType": row[2],
            "wattage": float(row[3]),
            "hours": float(row[4])
        })

    return jsonify(devices)


if __name__ == "__main__":
    app.run(debug=True)