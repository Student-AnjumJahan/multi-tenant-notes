import express from "express";
import {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
} from "../controllers/notes.controller.js";
import { Protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/").post(Protect, createNote).get(Protect, getNotes);
router.route("/:id").get(Protect, getNoteById).put(Protect, updateNote).delete(Protect, deleteNote);

export default router;
