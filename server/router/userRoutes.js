const express = require("express");
const {
  registerUser,
  loginUser,
  getLogin,
  logoutUser,
  getProfile
} = require("../controller/userController");
const isAuthenticated = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/login", getLogin);
router.post("/logout", logoutUser); // ✅ logout route
// 🔐 Protected route
router.get("/profile", isAuthenticated, getProfile);

module.exports = router;
