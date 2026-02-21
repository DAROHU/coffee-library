const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Crear café
app.post("/coffees", async (req, res) => {
  const { name, description, rating } = req.body;

  try {
    const coffee = await prisma.coffee.create({
      data: {
        name,
        description,
        rating: Number(rating),
      },
    });

    res.json(coffee);
  } catch (error) {
    res.status(500).json({ error: "Error creating coffee" });
  }
});

// Obtener todos los cafés
app.get("/coffees", async (req, res) => {
  const coffees = await prisma.coffee.findMany({
    orderBy: { createdAt: "desc" },
  });

  res.json(coffees);
});

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});

app.delete("/coffees/:id", async (req, res) => {
  const { id } = req.params;

  await prisma.coffee.delete({
    where: { id: Number(id) },
  });

  res.json({ message: "Coffee deleted" });
});