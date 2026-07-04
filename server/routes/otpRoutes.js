import express from 'express';
import { sendOTP, verifyOTP, checkOTPVerification } from '../controllers/otpController.js';

const router = express.Router();

// Send OTP to email
router.post('/send', sendOTP);

// Verify OTP
router.post('/verify', verifyOTP);

// Check if OTP is verified for an email
router.get('/check', checkOTPVerification);

export default router;
