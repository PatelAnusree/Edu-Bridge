import User from '../models/User.js';
import Student from '../models/Student.js';
import Mentor from '../models/Mentor.js';
import OTP from '../models/OTP.js';
import { generateToken } from '../utils/jwt.js';
import { sendEmail, sendWelcomeEmail, sendVerificationEmail, sendMentorApprovalEmail } from '../utils/emailService.js';
import crypto from 'crypto';

export const register = async (req, res) => {
  try {
    const { fullName, email, password, phoneNumber, role, ...profileData } = req.body;

    // Verify OTP before allowing registration
    const otpRecord = await OTP.findOne({ email, isVerified: true });
    if (!otpRecord) {
      return res.status(400).json({ success: false, message: 'Please verify your email first' });
    }

    // Check if user exists
    let user = await User.findOne({ email });
    
    if (user && role === user.role) {
      return res.status(400).json({ success: false, message: `User already registered as ${role}` });
    }

    // If user exists but registering as different role, allow it
    if (!user) {
      user = new User({
        fullName,
        email,
        password,
        phoneNumber,
        role,
        isEmailVerified: true, // Since they verified OTP
      });
      await user.save();
    }

    // Create role-specific profile
    if (role === 'student') {
      // Build student doc — only include optional enum fields if they have a valid value
      const studentDoc = {
        userId: user._id,
        // Personal info
        dateOfBirth: profileData.dateOfBirth || undefined,
        currentGrade: profileData.currentGrade || undefined,
        schoolName: profileData.schoolName || undefined,
        board: profileData.board || undefined,
        address: profileData.address || undefined,
        parentGuardianName: profileData.parentGuardianName || undefined,
        parentGuardianPhone: profileData.parentGuardianPhone || undefined,
        // Learning preferences
        subjectsInterested: profileData.subjectsInterested || [],
        subjectProficiencyLevels: profileData.subjectProficiency || {},
        extraCurricularInterests: profileData.extraCurricularInterests || [],
        // Availability
        availableDays: profileData.availableDays || [],
        availableTimeSlots: profileData.availableTimeSlots || [],
        // Learning mode — must match enum: Online | Offline | Both
        learningMode: profileData.learningMode || 'Online',
        preferredLanguage: profileData.preferredLanguage || undefined,
        // Optional enum fields — only set if a real value was provided
        ...(profileData.learningPurpose ? { learningPurpose: profileData.learningPurpose } : {}),
      };

      const student = new Student(studentDoc);
      await student.save();
    } else if (role === 'mentor') {
      const mentorDoc = {
        userId: user._id,
        applicationStatus: 'Pending',
        age: profileData.age || undefined,
        gender: profileData.gender || undefined,
        preferredLanguage: profileData.preferredLanguage || undefined,
        city: profileData.city || undefined,
        currentStatus: profileData.currentStatus || undefined,
        education: {
          highestQualification: profileData.education?.highestQualification || '',
          collegeName: profileData.education?.collegeName || '',
          yearOfStudy: profileData.education?.yearOfStudy || '',
          passedOutYear: profileData.education?.passedOutYear || '',
          cgpa: profileData.education?.cgpa || '',
        },
        bio: profileData.bio || '',
        mentorshipType: profileData.mentorshipType || undefined,
        academicSubjects: profileData.academicSubjects || [],
        gradeBands: (profileData.gradeBands || []).map(g => {
          const clean = g.replace('Grade ', '');
          if (clean === 'Intermediate') return '11–12';
          return clean;
        }),
        boards: profileData.boards || [],
        skillWorkshops: profileData.skillWorkshops || [],
        availableDays: profileData.availableDays || [],
        timeSlots: (profileData.timeSlots || []).map(slot => ({ startTime: slot, endTime: slot })),
        hoursPerWeek: profileData.hoursPerWeek ? parseInt(profileData.hoursPerWeek) || 0 : undefined,
        sessionPreference: profileData.sessionPreference || 'Online',
        volunteerMotivation: profileData.volunteerMotivation || '',
        previousVolunteeringExperience: profileData.previousVolunteeringExperience || false,
        previousTeachingExperience: profileData.previousTeachingExperience || false,
        linkedInProfile: profileData.linkedInProfile || '',
        emergencyContactName: profileData.emergencyContactName || '',
        emergencyContactNumber: profileData.emergencyContactNumber || '',
        emergencyContactRelationship: profileData.emergencyContactRelationship || '',
        teachingStyle: profileData.teachingStyle || 'Both',
        sessionFormat: profileData.sessionFormat || 'Group',
      };
      const mentor = new Mentor(mentorDoc);
      await mentor.save();
    }

    // Send welcome email
    await sendWelcomeEmail(email, fullName);

    // Clear OTP after successful registration
    await OTP.deleteOne({ email });

    const token = generateToken(user._id, user.role);

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(user._id, user.role);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        profilePhoto: user.profilePhoto,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpire = Date.now() + 3600000; // 1 hour

    await user.save();

    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h2 style="color: #4F46E5;">EduBridge — Password Reset</h2>
        <p>You requested a password reset. Click the button below to set a new password:</p>
        <a href="${resetLink}" style="
          display: inline-block;
          padding: 12px 24px;
          background: #4F46E5;
          color: #fff;
          border-radius: 6px;
          text-decoration: none;
          font-weight: bold;
          margin: 16px 0;
        ">Reset Password</a>
        <p>This link will expire in <strong>1 hour</strong>.</p>
        <p>If you didn't request this, you can safely ignore this email.</p>
      </div>
    `;

    await sendEmail(email, 'EduBridge — Password Reset Request', html);

    res.json({ success: true, message: 'Reset link sent to email' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    const resetToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      resetPasswordToken: resetToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid or expired token' });
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    res.json({ success: true, message: 'Password reset successful' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.body;

    const user = await User.findOne({ emailVerificationToken: token });
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid token' });
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    await user.save();

    res.json({ success: true, message: 'Email verified successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
