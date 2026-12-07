const express = require("express");
const router = express.Router();

const {getUsers,getUserById ,updateuserprofile} = require("../controller/usercontroller");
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

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)


module.exports = router;