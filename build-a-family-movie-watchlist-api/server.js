import express from "express";
import authRouter from "./routes/auth.js";
import watchlistRouter from "./routes/watchlist.js";

const app = express();

app.use(express.json());

// Authentication routes
app.use("/api/auth", authRouter);

// Watchlist routes
app.use("/api/watchlist", watchlistRouter);

// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});