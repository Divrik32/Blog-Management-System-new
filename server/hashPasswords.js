require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User"); 

async function hashOldPasswords() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        const users = await User.find({});

        for (let user of users) {
            if (!user.password.startsWith("$2b$")) {
                const hashed = await bcrypt.hash(user.password, 10); 
                user.password = hashed;
                await user.save();
                console.log(`Hashed password for: ${user.email}`);
            }
        }

        console.log("All old passwords hashed successfully!");
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

hashOldPasswords();