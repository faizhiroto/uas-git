import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.urlencoded({ extended: true }));

// HALAMAN UTAMA
app.get("/", async (req, res) => {
    const response = await fetch("http://backend:5000/barang");
    const data = await response.json();

    let rows = "";
    data.forEach((b, i) => {
        rows += `
        <tr>
            <td>${i + 1}</td>
            <td>${b.nama}</td>
            <td>${b.stok}</td>
            <td>Rp ${b.harga.toLocaleString()}</td>
            <td>
                <form action="/hapus/${b._id}" method="POST" style="display:inline;">
                    <button class="hapus">Hapus</button>
                </form>
            </td>
        </tr>`;
    });

    res.send(`
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Manajemen Barang</title>
    <style>
        body {
            font-family: Arial, Helvetica, sans-serif;
            background: #f4f6f8;
            padding: 30px;
        }
        h1 {
            text-align: center;
        }
        .container {
            max-width: 900px;
            margin: auto;
            background: white;
            padding: 25px;
            border-radius: 8px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        form {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr auto;
            gap: 10px;
            margin-bottom: 20px;
        }
        input, button {
            padding: 8px;
        }
        button {
            background: #007bff;
            color: white;
            border: none;
            cursor: pointer;
            border-radius: 4px;
        }
        button:hover {
            opacity: 0.9;
        }
        .hapus {
            background: red;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th {
            background: #007bff;
            color: white;
            padding: 10px;
        }
        td {
            padding: 8px;
            border-bottom: 1px solid #ddd;
            text-align: center;
        }
        tr:nth-child(even) {
            background: #f9f9f9;
        }
        .footer {
            text-align: center;
            margin-top: 15px;
            font-size: 12px;
            color: #666;
        }
    </style>
</head>
<body>

<div class="container">
    <h1>📦 Manajemen Barang</h1>

    <h3>Tambah Barang</h3>
    <form action="/tambah" method="POST">
        <input name="nama" placeholder="Nama Barang" required>
        <input type="number" name="stok" placeholder="Stok" required>
        <input type="number" name="harga" placeholder="Harga" required>
        <button type="submit">Tambah</button>
    </form>

    <h3>Daftar Barang</h3>
    <table>
        <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Stok</th>
            <th>Harga</th>
            <th>Aksi</th>
        </tr>
        ${rows}
    </table>

    <div class="footer">
        UAS Rekayasa Perangkat Lunak • Docker Compose
    </div>
</div>

</body>
</html>
    `);
});

// TAMBAH DATA
app.post("/tambah", async (req, res) => {
    await fetch("http://backend:5000/barang", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nama: req.body.nama,
            stok: Number(req.body.stok),
            harga: Number(req.body.harga)
        })
    });
    res.redirect("/");
});

// HAPUS DATA
app.post("/hapus/:id", async (req, res) => {
    const id = req.params.id;

    await fetch(`http://backend:5000/barang/${id}`, {
        method: "DELETE"
    });

    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Frontend running on port 3000");
});
