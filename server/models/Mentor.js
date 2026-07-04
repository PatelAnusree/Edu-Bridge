import mongoose from 'mongoose';

const mentorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    age: Number,
    gender: String,
    preferredLanguage: String,
    
    // Current status
    currentStatus: {
      type: String,
      enum: ['Studying', 'Working', 'Graduated', 'Other'],
    },
    
    // Education/Profession
    education: {
      collegeName: String,
      course: String,
      yearOfStudy: String,
      highestQualification: String,
      passedOutYear: String,
      cgpa: String,
    },
    
    profession: {
      organizationName: String,
      professionType: String,
      yearsOfExperience: Number,
    },
    
    // Mentor profile
    bio: String,
    skills: [String],
    teachingStyle: String,
    motivationToMentor: String,
    
    // Mentorship type
    mentorshipType: {
      type: String,
      enum: ['Academic support', 'Skill workshops', 'Both'],
    },
    
    // Subjects (academic)
    academicSubjects: [String],
    gradeBands: [
      {
        type: String,
        enum: ['1–5', '6–8', '9–10', '11–12'],
      },
    ],
    boards: [
      {
        type: String,
        enum: ['SSC', 'CBSE', 'ICSE'],
      },
    ],
    
    // Skills workshops
    skillWorkshops: [String],
    
    // Session format
    sessionFormat: {
      type: String,
      enum: ['Group', 'One-to-one', 'Both'],
    },
    
    // Availability
    availableDays: [String],
    availableDate: Date,
    timeSlots: [
      {
        startTime: String,
        endTime: String,
      },
    ],
    hoursPerWeek: Number,
    sessionPreference: {
      type: String,
      enum: ['Online', 'Offline', 'Both'],
    },
    localitiesForTravel: [String],
    
    // Experience
    volunteerMotivation: String,
    previousVolunteeringExperience: Boolean,
    previousTeachingExperience: Boolean,
    
    // Verification
    idProof: String, // URL
    linkedInProfile: String,
    emergencyContactName: String,
    emergencyContactNumber: String,
    emergencyContactRelationship: String,
    
    // Application status
    applicationStatus: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Need More Information'],
      default: 'Pending',
    },
    approvedAt: Date,
    rejectionReason: String,
    infoRequestedAt: Date,
    infoRequestMessage: String,
    
    // Rating
    averageRating: {
      type: Number,
      default: 0,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

mentorSchema.index({ applicationStatus: 1 });
mentorSchema.index({ academicSubjects: 1, sessionPreference: 1 });

export default mongoose.model('Mentor', mentorSchema);
