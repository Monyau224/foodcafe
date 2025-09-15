const express = require("express");
const cors = require("cors");
const { Low } = require("lowdb");
const { JSONFile } = require("lowdb/node");  // 👈 fix here

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// setup db
const adapter = new JSONFile("db.json");
const db = new Low(adapter, { products: [] });


async function initDb() {
  await db.read();
  db.data ||= { products: [] };

  // GET all products
  app.get("/products", (req, res) => {
    res.json(db.data.products);
  });

  // POST new product
  app.post("/products", async (req, res) => {
    const product = { id: Date.now(), ...req.body };
    db.data.products.push(product);
    await db.write();
    res.status(201).json(product);
  });

  // PUT update product
  app.put("/products/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const index = db.data.products.findIndex((p) => p.id === id);
    if (index === -1) return res.status(404).json({ error: "Not found" });

    db.data.products[index] = { ...db.data.products[index], ...req.body };
    await db.write();
    res.json(db.data.products[index]);
  });

  // DELETE product
  app.delete("/products/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    db.data.products = db.data.products.filter((p) => p.id !== id);
    await db.write();
    res.status(204).end();
  });

  app.listen(port, () => console.log(`✅ Server running on port ${port}`));
}

initDb();
