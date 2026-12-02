
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findByUsername } from "../utils/db.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body || {};

    // Check for missing credentials
    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !username ||
      !password
    ) {
      return res.status(400).json({
        error: "Username and password are required."
      });
    }

    // Find the user
    const user = findByUsername(username);

    if (!user) {
      return res.status(401).json({
        error: "Invalid username or password."
      });
    }

    // Compare password with stored password hash
    const isPasswordValid = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        error: "Invalid username or password."
      });
    }

    // Generate a JWT token
    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h"
      }
    );

    return res.status(200).json({ token });

  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      error: "Internal server error."
    });
  }
});

export default router;
