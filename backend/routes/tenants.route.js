import express from "express";
import { upgradePlan } from "../controllers/tenants.controller.js";
import { Protect, adminOnly } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/:slug/upgrade", Protect, adminOnly, upgradePlan);

export default router;
