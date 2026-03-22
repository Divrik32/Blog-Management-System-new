const User = require("../models/User");
const sendEmail = require("../utils/sendEmail");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// create user 
exports.createUser = async (req, res) => {
    try {
        const { name, email, password, bio } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // OTP generate
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        const user = new User({
            name,
            email,
            password: hashedPassword,
            bio,
            profilePicture: req.file ? req.file.path : "",
            otp,
            otpExpire: Date.now() + 5 * 60 * 1000
        });

        await user.save();

        await sendEmail(
            email,
            "Email Verification OTP",
            `Your OTP is ${otp}`
        );

        res.status(201).json({
            message: "OTP sent to your email. Please verify."
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// get all users
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// get single user
exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// update user
exports.updateUser = async (req, res) => {
    try {

        const userId = req.params.id;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // name
        if (req.body.name) {
            user.name = req.body.name;
        }

        // email
        if (req.body.email) {
            user.email = req.body.email;
        }

        // bio
        if (req.body.bio) {
            user.bio = req.body.bio;
        }

        // password (hash required)
        if (req.body.password) {
            const hashed = await bcrypt.hash(req.body.password, 10);
            user.password = hashed;
        }

        // profile picture
        if (req.file) {
            user.profilePicture = req.file.path.replace(/\\/g, "/");
        }

        const updatedUser = await user.save();

        res.json({
            message: "User updated",
            user: updatedUser
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// delete user
exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// verify email
exports.verifyEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        if (user.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }
        if (user.otpExpire < Date.now()) {
            return res.status(400).json({ message: "OTP expired" });
        }
        user.isVerified = true;
        user.otp = null;
        user.otpExpire = null;
        await user.save();
        res.json({
            message: "Email verified successfully"
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// login user
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (!user.isVerified) {
            return res.status(400).json({ message: "Please verify your email first" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // Save token as cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: "lax"
        });

        // Save user details in session
        req.session.user = {
            id: user._id,
            name: user.name,
            email: user.email
        };

        res.json({
            message: "Login successful",
            token,
            user: req.session.user
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.logoutUser = async (req, res) => {
    try {

        res.clearCookie("token");

        res.json({
            message: "Logout successful"
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.forgotPassword = async (req, res) => {
    try {

        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ message: "User not found" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        user.resetOtp = otp;
        user.resetOtpExpire = Date.now() + 5 * 60 * 1000;

        await user.save();

        await sendEmail(
            email,
            "Reset Password OTP",
            `Your OTP is ${otp}`
        );

        res.json({
            message: "OTP sent to email"
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.resetPassword = async (req, res) => {
    try {

        const { email, otp, newPassword } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ message: "User not found" });
        }

        if (user.resetOtp !== otp) {
            return res.json({ message: "Invalid OTP" });
        }

        if (user.resetOtpExpire < Date.now()) {
            return res.json({ message: "OTP expired" });
        }

        const hashed = await bcrypt.hash(newPassword, 10);

        user.password = hashed;
        user.resetOtp = null;
        user.resetOtpExpire = null;

        await user.save();

        res.json({
            message: "Password reset successful"
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// get logged user profile

exports.getMyProfile = async (req, res) => {
    try {

        const user = await User.findById(
            req.userId
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// update own profile

exports.updateMyProfile = async (req, res) => {

    try {
        const user = await User.findById(
            req.userId
        );
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        if (req.body.name) {
            user.name = req.body.name;
        }
        if (req.body.bio) {
            user.bio = req.body.bio;
        }
        if (req.body.email) {
            user.email = req.body.email;
        }
        if (req.body.password) {
            const hashed = await bcrypt.hash(
                req.body.password,
                10
            );
            user.password = hashed;
        }
        if (req.file) {
            user.profilePicture =
                req.file.path.replace(/\\/g, "/");
        }
        const updated = await user.save();
        res.json(updated);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};