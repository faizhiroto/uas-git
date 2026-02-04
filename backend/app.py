from flask import Flask, request, jsonify
from pymongo import MongoClient
from bson.objectid import ObjectId

app = Flask(__name__)

# Koneksi MongoDB (container name: mongodb)
client = MongoClient("mongodb://mongodb:27017/")
db = client["db_barang"]
barang = db["barang"]

# GET semua barang
@app.route("/barang", methods=["GET"])
def get_barang():
    data = []
    for b in barang.find():
        data.append({
            "_id": str(b["_id"]),   # WAJIB string untuk frontend
            "nama": b["nama"],
            "stok": b["stok"],
            "harga": b["harga"]
        })
    return jsonify(data)

# POST tambah barang
@app.route("/barang", methods=["POST"])
def tambah_barang():
    data = request.json
    barang.insert_one({
        "nama": data["nama"],
        "stok": data["stok"],
        "harga": data["harga"]
    })
    return jsonify({"message": "Barang berhasil ditambahkan"})

# DELETE hapus barang
@app.route("/barang/<id>", methods=["DELETE"])
def hapus_barang(id):
    barang.delete_one({ "_id": ObjectId(id) })
    return jsonify({"message": "Barang berhasil dihapus"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
