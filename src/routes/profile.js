const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");

router.get("/", auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.put("/", auth, async (req, res, next) => {
  try {
    const { name, bio } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { name, bio },
      { new: true }
    ).select("-password");
    res.json(user);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
