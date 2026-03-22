const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS
  }
});

transporter.verify(function (error, success) {
  if (error) {
    console.log("SMTP ERROR:", error);
  } else {
    console.log("SMTP Server is ready to send mail");
  }
});

const sendEmail = async (to, subject, text) => {
  try {
    const info = await transporter.sendMail({
      from: `"Blog Management System" <${process.env.EMAIL}>`,
      to,
      subject,
      text
    });

    console.log("Email sent:", info.response);
  } catch (err) {
    console.log("Mail error:", err);
    throw err;
  }
};

module.exports = sendEmail;