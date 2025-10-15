import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Привіт! Express у Docker працює(оновлено)");
});

app.get("/health", (req, res) => {
  const mongoState = mongoose.connection.readyState; 
  res.json({
    status: "ok",
    mongo: ["disconnected","connected","connecting","disconnecting"][mongoState] || mongoState
  });
});

const itemSchema = new mongoose.Schema(
  { name: { type: String, required: true } },
  { timestamps: true }
);
const Item = mongoose.model("Item", itemSchema);

app.get("/api/items", async (req, res) => {
  const items = await Item.find().lean();
  res.json(items);
});

app.post("/api/items", async (req, res) => {
  const item = await Item.create({ name: req.body.name || "Без назви" });
  res.status(201).json(item);
});

app.get("/api/items/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).lean();
    if (!item) return res.status(404).json({ message: "Not found" });
    res.json(item);
  } catch (e) {
    res.status(400).json({ message: "Invalid id" });
  }
});

app.put("/api/items/:id", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || typeof name !== "string") {
      return res.status(400).json({ message: "Field 'name' is required (string)" });
    }
    const updated = await Item.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ message: "Invalid id" });
  }
});

app.delete("/api/items/:id", async (req, res) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ ok: true, deletedId: deleted._id });
  } catch (e) {
    res.status(400).json({ message: "Invalid id" });
  }
});

const PORT = process.env.PORT || 3000;

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/appdb";

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Підключено до MongoDB");
    app.listen(PORT, () => console.log(`Сервер слухає на http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Помилка підключення до MongoDB:", err.message);
    process.exit(1);
  });
