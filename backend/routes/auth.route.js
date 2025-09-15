import express from "express";
import { login, logout, signup } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signup", signup); // create new user
router.post("/login", login);   // login existing user
router.post("/logout", logout); // logout (client discards token)

export default router;
