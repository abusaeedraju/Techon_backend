import nodemailer from "nodemailer";
export const sendOrderConfirmation = async (
  email: string,
  html: string,
  subject: string,
) => {

  const adminEmail = "info@techon345.com";

  // const transporter = nodemailer.createTransport({
  //   service: "gmail", // Use your email service provider
  //   auth: {
  //     user: adminEmail, // Your email address
  //     pass: process.env.MAIL_PASS, // Your email password
  //   },
  // });

  const transporter = nodemailer.createTransport({
    host: 'smtp.hostinger.com',
    port: 465,           // or 587
    secure: true,        // true for 465, false for 587
    auth: {
      user: 'info@techon345.com',
      pass: 'EgriEdit11!!..', // the mailbox password from hPanel
    },
  });

  // Set up email data
  const mailOptions = {
    from: `"TechON"<${adminEmail}>`, // Sender address
    to: email, // List of receivers
    subject, // Subject line
    // text: `Your OTP code is ${otp}` // Plain text body
    html, // HTML body
  };

  // Send mail with defined transport object
  await transporter.sendMail(mailOptions);
};
