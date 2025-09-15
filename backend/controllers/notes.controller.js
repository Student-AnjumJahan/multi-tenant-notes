import Note from "../models/Note.js";
import Tenant from "../models/Tenant.js";

export const createNote = async (req, res) => {
  const tenant = await Tenant.findOne({ slug: req.user.tenant });
  const noteCount = await Note.countDocuments({ tenant: req.user.tenant });

  if (tenant.plan === "Free" && noteCount >= 3) {
    return res.status(403).json({ message: "Free plan limit reached. Upgrade to Pro." });
  }

  const note = await Note.create({
    title: req.body.title,
    content: req.body.content,
    tenant: req.user.tenant,
    createdBy: req.user._id,
  });

  res.status(201).json(note);
};

export const getNotes = async (req, res) => {
  const notes = await Note.find({ tenant: req.user.tenant });
  res.json(notes);
};

export const getNoteById = async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, tenant: req.user.tenant });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json(note);
};

export const updateNote = async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, tenant: req.user.tenant },
    req.body,
    { new: true }
  );
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json(note);
};

export const deleteNote = async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, tenant: req.user.tenant });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Note deleted" });
};
