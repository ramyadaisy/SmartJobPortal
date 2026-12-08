const multer = require("multer");
const storage = multer.memoryStorage();
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5*1024*1024
    },
    fileFilter: (req,file,cd) => {
        if(file.mimetype.startsWith("image/")) {
            cd(null, true);
        } else {
            cd(new Error("Only image files are allowed"));
        }
    }
});
module.exports = upload;