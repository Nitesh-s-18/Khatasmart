const express = require("express");
const router = express.Router();

const {getUsers,getUserById } = require("../controller/usercontroller");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getUsers
);
router.get("/getuserbyid",
    authmiddleware,
    getUserById
);

module.exports = router;