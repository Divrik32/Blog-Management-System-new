const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        if (file.fieldname === "profilePicture") {
            cb(null, "uploads/users");
        }
        else if (file.fieldname === "postImage") {
            cb(null, "uploads/posts");
        }
    },

    filename: function (req, file, cb) {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({ storage });

module.exports = upload;