const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./equipment.json";

// Helper functions
const readData = () => JSON.parse(fs.readFileSync(DATA_FILE));
const writeData = (data) =>
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

// GET all equipment
app.get("/api/equipment", (req, res) => {
  const data = readData();
  res.json(data);
});

// ADD equipment
app.post("/api/equipment", (req, res) => {
  const data = readData();
  const newItem = { id: Date.now(), ...req.body };
  data.push(newItem);
  writeData(data);
  res.json(data);
});

// UPDATE equipment
app.put("/api/equipment/:id", (req, res) => {
  const data = readData();
  const id = Number(req.params.id);
  const index = data.findIndex((e) => e.id === id);

  data[index] = { ...data[index], ...req.body };
  writeData(data);
  res.json(data);
});

// DELETE equipment
app.delete("/api/equipment/:id", (req, res) => {
  const data = readData();
  const id = Number(req.params.id);
  const filtered = data.filter((e) => e.id !== id);
  writeData(filtered);
  res.json(filtered);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});