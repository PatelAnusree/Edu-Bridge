import nodemailer from "nodemailer";
// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify SMTP connection when the server starts
transporter.verify((error, success) => {
  if (error) {
    console.error("SMTP configuration error:", error.message);
  } else {
    console.log("SMTP server is ready to send emails");
  }
});

export const sendEmail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: `"EduBridge" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });

    console.log(`Email sent successfully to ${to}`);
  } catch (error) {
    console.error("Email sending error:", error);
    throw new Error("Failed to send email");
  }
};

export const sendWelcomeEmail = async (email, name) => {
  const html = `
    <h2>Welcome to EduBridge, ${name}!</h2>
    <p>We're excited to have you join our mentorship platform.</p>
    <p>Please verify your email to get started.</p>
  `;

  await sendEmail(email, "Welcome to EduBridge", html);
};

export const sendVerificationEmail = async (email, token) => {
  const verificationLink = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;

  const html = `
    <h2>Email Verification</h2>
    <p>Click the link below to verify your email:</p>
    <a href="${verificationLink}">${verificationLink}</a>
  `;

  await sendEmail(email, "Verify Your Email", html);
};

export const sendMentorApprovalEmail = async (email, name, status) => {
  const html = `
    <h2>Application Status Update</h2>
    <p>Hi ${name},</p>
    <p>Your mentor application has been <strong>${status}</strong>.</p>
  `;

  await sendEmail(email, "Mentor Application Status", html);
};

export const sendSessionReminderEmail = async (
  email,
  subject,
  sessionDate
) => {
  const html = `
    <h2>Session Reminder</h2>
    <p>You have an upcoming session:</p>
    <p><strong>Subject:</strong> ${subject}</p>
    <p><strong>Date & Time:</strong> ${sessionDate}</p>
  `;

  await sendEmail(email, "Session Reminder", html);
};

export const sendOTPEmail = async (email, otp) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
      <h2 style="color: #4F46E5;">EduBridge Email Verification</h2>

      <p>Your OTP (One-Time Password) is:</p>

      <div style="
        font-size: 32px;
        font-weight: bold;
        letter-spacing: 8px;
        color: #4F46E5;
        padding: 20px;
        text-align: center;
        background: #f5f5f5;
        border-radius: 8px;
      ">
        ${otp}
      </div>

      <p>This OTP is valid for <strong>5 minutes</strong>.</p>

      <p>Please do not share this code with anyone.</p>

      <p>If you didn't request this email, you can safely ignore it.</p>
    </div>
  `;

  await sendEmail(email, "EduBridge - Email Verification OTP", html);
};