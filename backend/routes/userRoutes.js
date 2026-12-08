const express = require("express")
const router = express.Router();
const {getuserbyId,getjobseekers,updateuserprofile,uploadProfilePhoto,getProfilePhoto} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const upload = require("../middleware/uploadmiddleware");
router.get("/getuserbyid",authmiddleware,authorizedrole("jobseeker","recruiter"),getuserbyId);
router.get("/getjobseekers",authmiddleware,authorizedrole("recruiter"),getjobseekers);
router.patch("/updateduser",authmiddleware,authorizedrole("jobseeker","recruiter"),updateuserprofile);
router.post("/upload-profile-photo",authmiddleware,upload.single("profilePhoto"),uploadProfilePhoto);
router.get("/get-profile-photo",authmiddleware,getProfilePhoto);
module.exports = router;