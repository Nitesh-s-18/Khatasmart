const express = require("express");
const router = express.Router();

const { registerUser, loginUser,getUsers } = require("../controller/usercontroller");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/dashboard", getUsers);

module.exports = router;