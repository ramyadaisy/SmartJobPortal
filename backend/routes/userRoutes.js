const express = require("express")
const router = express.Router();
const {getuserbyId,getjobseekers} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")

router.get("/getuserbyid",authmiddleware,authorizedrole("jobseeker","recruiter"),getuserbyId);

router.get("/getjobseekers",authmiddleware,authorizedrole("recruiter"),getjobseekers);

module.exports = router;