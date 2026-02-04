from flask import Flask, request, jsonify
from pymongo import MongoClient
from bson.objectid import ObjectId

app = Flask(__name__)

client = MongoClient("mongodb://mongodb:27017/")
db = client["db_barang"]
barang = db["barang"]

@app.route("/barang", methods=["GET"])
def get_barang():
    data = []
    for b in barang.find():
        data.append({
            "id": str(b["_id"]),
            "nama": b["nama"],
            "stok": b["stok"],
            "harga": b["harga"]
        })
    return jsonify(data)

@app.route("/barang", methods=["POST"])
def tambah_barang():
    data = request.json
    barang.insert_one({
        "nama": data["nama"],
        "stok": data["stok"],
        "harga": data["harga"]
    })
    return jsonify({"message": "Barang ditambahkan"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
