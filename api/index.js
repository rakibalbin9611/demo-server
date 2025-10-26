import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

// ===== Middleware =====
app.use(cors());
app.use(express.json());

// ===== Dummy user data =====
const users = [
  { id: 1, name: "Rakib", email: "rakib@example.com" },
  { id: 2, name: "Rahim", email: "rahim@example.com" },
  { id: 3, name: "Karim", email: "karim@example.com" },
];

// ===== Routes =====
app.get("/", (req, res) => {
  res.send("Welcome to the Express server!");
});

app.get("/users", (req, res) => {
  res.status(200).json({
    success: true,
    message: "User list fetched successfully",
    data: users,
  });
});

export default app;
