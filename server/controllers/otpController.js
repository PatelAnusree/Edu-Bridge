import OTP from "../models/OTP.js";
import { generateOTP, getOTPExpiration } from "../utils/otpGenerator.js";
import { sendOTPEmail } from "../utils/emailService.js";

export const sendOTP = async (req, res) => {
  try {
    let { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    email = email.trim().toLowerCase();

    const otp = generateOTP().toString();
    console.log(`[DEV] Generated OTP for ${email}: ${otp}`);
    const expiresAt = getOTPExpiration();

    await OTP.findOneAndUpdate(
      { email },
      {
        email,
        otp,
        expiresAt,
        isVerified: false,
        attempts: 0,
      },
      {
        upsert: true,
        new: true,
      }
    );

    await sendOTPEmail(email, otp);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.error("Error sending OTP:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send OTP",
    });
  }
};

export const verifyOTP = async (req, res) => {
  try {
    let { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    email = email.trim().toLowerCase();
    otp = otp.toString().trim();

    const otpRecord = await OTP.findOne({ email });

    if (!otpRecord) {
      return res.status(404).json({
        success: false,
        message: "OTP not found",
      });
    }

    if (new Date() > otpRecord.expiresAt) {
      await OTP.deleteOne({ email });

      return res.status(400).json({
        success: false,
        message: "OTP has expired",
      });
    }

    if (otpRecord.attempts >= 3) {
      await OTP.deleteOne({ email });

      return res.status(429).json({
        success: false,
        message: "Too many attempts. Request a new OTP.",
      });
    }

    if (otpRecord.otp !== otp) {
      otpRecord.attempts += 1;
      await otpRecord.save();

      return res.status(400).json({
        success: false,
        message: `Invalid OTP. ${3 - otpRecord.attempts} attempts remaining.`,
      });
    }

    otpRecord.isVerified = true;
    await otpRecord.save();

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.error("Error verifying OTP:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to verify OTP",
    });
  }
};

export const checkOTPVerification = async (req, res) => {
  try {
    const email = req.query.email?.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const otpRecord = await OTP.findOne({
      email,
      isVerified: true,
    });

    return res.status(200).json({
      success: true,
      verified: !!otpRecord,
    });
  } catch (error) {
    console.error("Error checking OTP verification:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to check verification status",
    });
  }
};