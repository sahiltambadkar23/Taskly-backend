const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Note = require("../models/Note");


router.post("/", auth, async (req, res, next) => {
  try {
    const note = await Note.create({ ...req.body, user: req.userId });
    res.json(note);
  } catch (err) {
    next(err);
  }
});


router.get("/", auth, async (req, res, next) => {
  try {
    const { q, tag, pinned } = req.query;
    const filter = { user: req.userId };

    if (q) filter.$or = [{ title: new RegExp(q, "i") }, { content: new RegExp(q, "i") }];
    if (tag) filter.tags = tag;
    if (pinned) filter.pinned = pinned === "true";

    const notes = await Note.find(filter).sort({ pinned: -1, updatedAt: -1 });
    res.json(notes);
  } catch (err) {
    next(err);
  }
});


router.get("/:id", auth, async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.userId });
    if (!note) return res.status(404).json({ error: "Not found" });
    res.json(note);
  } catch (err) {
    next(err);
  }
});


router.put("/:id", auth, async (req, res, next) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true }
    );
    if (!note) return res.status(404).json({ error: "Not found" });
    res.json(note);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", auth, async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!note) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
