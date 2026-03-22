const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect(
  "mongodb+srv://divyamondal2001:mH54W0VeQsyNplYD@cluster0.n4ozwik.mongodb.net/blog-management-system"
)
.then(async () => {

    console.log("MongoDB connected");

    const result = await User.updateMany(
        {},
        {
            $set: {
                resetOtp: null,
                resetOtpExpire: null
            }
        }
    );

    console.log("Updated users:", result.modifiedCount);

    mongoose.disconnect();
})
.catch(err => console.log(err));