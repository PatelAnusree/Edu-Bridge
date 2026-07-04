const INTENT_RULES = [
  { intent: 'dashboard', keywords: ['dashboard', 'summary', 'summarize', 'overview', 'my progress', 'how am i performing', 'show my progress', 'how many quizzes have i completed'] },
  { intent: 'quiz', keywords: ['quiz', 'quiz mistakes', 'correct answer', 'mcq', 'mcqs', 'practice quiz', 'practice questions', 'generate quiz', 'create quiz', 'make quiz', 'questions', 'homework', 'solve', 'step by step'] },
  { intent: 'mentor', keywords: ['mentor', 'mentor recommendation', 'choose mentor', 'which mentor', 'book mentor', 'mentor session', 'mentor feedback'] },
  { intent: 'study_plan', keywords: ['study plan', 'weekly plan', 'revision plan', 'timetable', 'schedule', 'prepare for exam'] },
  { intent: 'progress', keywords: ['progress', 'improvement', 'weak subject', 'strong subject', 'score trend', 'am i improving'] },
  { intent: 'certificate', keywords: ['certificate', 'certificates', 'badge', 'achievement', 'earned'] },
  { intent: 'resource', keywords: ['resource', 'resources', 'materials', 'notes', 'books', 'youtube', 'video', 'article'] },
  { intent: 'extracurricular', keywords: ['extracurricular', 'extra curricular', 'robotics', 'coding', 'web development', 'ai basics', 'pottery', 'crochet', 'drawing', 'painting', 'music', 'dance', 'chess', 'public speaking', 'debate', 'creative writing', 'poetry', 'photography', 'video editing', 'gardening', 'yoga', 'sports', 'drama', 'content creation', 'art & craft'] },
  { intent: 'platform_help', keywords: ['how do i', 'how to', 'book a mentor', 'how quizzes work', 'how certificates work', 'how are mentors assigned', 'how is my progress calculated', 'update my profile', 'edubridge'] },
  { intent: 'education', keywords: ['explain', 'what is', 'why does', 'how does', 'concept', 'chapter', 'topic', 'learn', 'teach me', 'short notes', 'flashcards', 'mnemonic', 'formula'] },
];

export const detectIntent = (message = '') => {
  const normalized = message.toLowerCase().trim();

  for (const rule of INTENT_RULES) {
    if (rule.keywords.some((keyword) => normalized.includes(keyword))) {
      return rule.intent;
    }
  }

  return 'general';
};