const express = require("express");
const router = express.Router();

const { createUser, getUsers, getUser, updateUser, deleteUser, verifyEmail, loginUser, logoutUser, forgotPassword, resetPassword, sessionCheck, getMyProfile, updateMyProfile } = require("../controllers/userController");

const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/authMiddleware");
const checkUserMatch = require("../middleware/checkUserMatch");

// create user
router.post("/register", upload.single("profilePicture"), createUser);

// get all users
router.get("/", getUsers);

// profile overview

router.get(
    "/me",
    authMiddleware,
    getMyProfile
);


// edit profile

router.put(
    "/me",
    authMiddleware,
    upload.single("profilePicture"),
    updateMyProfile
);

// get single user
router.get("/:id", getUser);

// router.get(
//     "/edit-blog/:userId",
//     authMiddleware,
//     checkUserMatch,
//     (req, res) => {
//         res.json({ message: "Welcome to edit blog page" });
//     }
// );

// update user
router.put("/:id", upload.single("profilePicture"), updateUser);

// delete user
router.delete("/:id", deleteUser);

// verify email
router.post("/verify-email", verifyEmail);

// login
router.post("/login", loginUser);

// logout
router.post("/logout", logoutUser);

// forgot password
router.post("/forgot-password", forgotPassword);

// reset password
router.post("/reset-password", resetPassword);



module.exports = router;