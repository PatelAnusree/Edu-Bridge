import Student from '../models/Student.js';
import Mentor from '../models/Mentor.js';
import Match from '../models/Match.js';

// Mentor Matching Algorithm
export const matchStudentWithMentors = async (studentId) => {
  try {
    const student = await Student.findOne({ userId: studentId }).populate('userId');
    if (!student) throw new Error('Student not found');

    const approvedMentors = await Mentor.find({
      applicationStatus: 'Approved',
    }).populate('userId');

    const matches = await Promise.all(
      approvedMentors.map(async (mentor) => {
        const score = calculateMatchScore(student, mentor);
        
        // Create or update match record
        let match = await Match.findOne({ studentId, mentorId: mentor._id });
        if (!match) {
          match = new Match({
            studentId,
            mentorId: mentor._id,
            matchScore: score.total,
            matchingFactors: score.factors,
            matchCategory: getMatchCategory(score.total),
          });
          await match.save();
        }
        
        return {
          _id: match._id,
          mentor: {
            _id: mentor._id,
            name: mentor.userId.fullName,
            bio: mentor.bio,
            subjects: mentor.academicSubjects,
            rating: mentor.averageRating,
          },
          matchScore: score.total,
          matchCategory: getMatchCategory(score.total),
        };
      })
    );

    // Sort by match score
    return matches.sort((a, b) => b.matchScore - a.matchScore);
  } catch (error) {
    console.error('Matching error:', error);
    throw error;
  }
};

// Calculate match score based on 6 factors
const calculateMatchScore = (student, mentor) => {
  const factors = {
    subjectMatch: calculateSubjectMatch(student, mentor),
    availabilityOverlap: calculateAvailabilityOverlap(student, mentor),
    gradeMatch: calculateGradeMatch(student, mentor),
    languageMatch: calculateLanguageMatch(student, mentor),
    experienceLevel: calculateExperienceLevel(student, mentor),
    locationModePreference: calculateLocationModeMatch(student, mentor),
  };

  const total =
    (factors.subjectMatch * 0.30) +
    (factors.availabilityOverlap * 0.25) +
    (factors.gradeMatch * 0.15) +
    (factors.languageMatch * 0.10) +
    (factors.experienceLevel * 0.15) +
    (factors.locationModePreference * 0.05);

  return { factors, total: Math.round(total) };
};

// Subject match: 0-100
const calculateSubjectMatch = (student, mentor) => {
  const studentSubjects = student.subjectsInterested || [];
  const mentorSubjects = mentor.academicSubjects || [];
  
  if (studentSubjects.length === 0 || mentorSubjects.length === 0) return 50;
  
  const commonSubjects = studentSubjects.filter(s => 
    mentorSubjects.some(m => m.toLowerCase() === s.toLowerCase())
  ).length;
  
  return (commonSubjects / Math.max(studentSubjects.length, mentorSubjects.length)) * 100;
};

// Availability overlap: 0-100
const calculateAvailabilityOverlap = (student, mentor) => {
  const studentDays = student.availableDays || [];
  const mentorDays = mentor.availableDays || [];
  
  if (studentDays.length === 0 || mentorDays.length === 0) return 50;
  
  const commonDays = studentDays.filter(d => mentorDays.includes(d)).length;
  return (commonDays / 7) * 100;
};

// Grade match: 0-100
const calculateGradeMatch = (student, mentor) => {
  const studentGrade = student.currentGrade;
  const mentorGrades = mentor.gradeBands || [];
  
  if (!studentGrade || mentorGrades.length === 0) return 50;
  return mentorGrades.some(g => matchesGradeBand(studentGrade, g)) ? 100 : 30;
};

// Language match: 0-100
const calculateLanguageMatch = (student, mentor) => {
  const studentLang = student.preferredLanguage;
  const mentorLang = mentor.preferredLanguage;
  
  if (!studentLang || !mentorLang) return 50;
  return studentLang.toLowerCase() === mentorLang.toLowerCase() ? 100 : 50;
};

// Experience level match: 0-100
const calculateExperienceLevel = (student, mentor) => {
  const studentLevel = student.currentLevel || 'Beginner';
  const mentorExperience = mentor.profession?.yearsOfExperience || 0;
  
  if (mentorExperience >= 5) return 100;
  if (mentorExperience >= 2) return 80;
  return 60;
};

// Location/mode preference match: 0-100
const calculateLocationModeMatch = (student, mentor) => {
  const studentMode = student.learningMode;
  const mentorMode = mentor.sessionPreference;
  
  if (!studentMode || !mentorMode) return 50;
  
  if (studentMode === 'Both' || mentorMode === 'Both') return 90;
  return studentMode.toLowerCase() === mentorMode.toLowerCase() ? 100 : 40;
};

// Helper functions
const matchesGradeBand = (grade, band) => {
  const gradeNum = parseInt(grade);
  if (band === '1–5') return gradeNum >= 1 && gradeNum <= 5;
  if (band === '6–8') return gradeNum >= 6 && gradeNum <= 8;
  if (band === '9–10') return gradeNum >= 9 && gradeNum <= 10;
  if (band === '11–12') return gradeNum >= 11 && gradeNum <= 12;
  return false;
};

const getMatchCategory = (score) => {
  if (score > 85) return 'Top match';
  if (score >= 70) return 'Good match';
  return 'Alternative match';
};

export default matchStudentWithMentors;
