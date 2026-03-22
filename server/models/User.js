const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true
        },
        bio: {
            type: String,
            default: ""
        },
        profilePicture: {
            type: String,
            default: ""
        },
        isVerified: {
            type: Boolean,
            default: false
        },

        otp: {
            type: String
        },

        otpExpire: {
            type: Date
        },
        resetOtp: {
            type: String
        },
        
        resetOtpExpire: {
            type: Date
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    });

module.exports = mongoose.model("User", userSchema);