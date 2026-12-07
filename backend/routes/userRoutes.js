const express = require("express")
const router = express.Router();
const {getuserbyId,getjobseekers,updateuserprofile} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")

router.get("/getuserbyid",authmiddleware,authorizedrole("jobseeker","recruiter"),getuserbyId);

router.get("/getjobseekers",authmiddleware,authorizedrole("recruiter"),getjobseekers);

router.patch("/updateduser",authmiddleware,authorizedrole("jobseeker","recruiter"),updateuserprofile);
module.exports = router;